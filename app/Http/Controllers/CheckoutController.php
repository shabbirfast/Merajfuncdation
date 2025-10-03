<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Stripe\Stripe;
use Stripe\PaymentIntent;
use App\Models\Donation;
use Inertia\Inertia;

class CheckoutController extends Controller
{
    public function __construct()
    {
        Stripe::setApiKey(config('services.stripe.secret'));
    }

    public function show(Request $request)
    {
        $amount = $request->get('amount', 0);
        $donationType = $request->get('type', 'one-time');
        $cause = $request->get('cause', 'general');

        return Inertia::render('Checkout', [
            'amount' => $amount,
            'donationType' => $donationType,
            'cause' => $cause,
            'stripeKey' => config('services.stripe.key'),
        ]);
    }

    public function createPaymentIntent(Request $request)
    {
        $request->validate([
            'amount' => 'required|numeric|min:1',
            'donor_name' => 'required|string|max:255',
            'donor_email' => 'required|email|max:255',
            'donation_type' => 'required|in:one-time,monthly',
            'cause' => 'required|string',
            'message' => 'nullable|string|max:1000',
            'is_anonymous' => 'boolean',
        ]);

        try {
            $amount = $request->amount * 100; // Convert to cents

            $paymentIntent = PaymentIntent::create([
                'amount' => $amount,
                'currency' => 'usd',
                'metadata' => [
                    'donor_name' => $request->donor_name,
                    'donor_email' => $request->donor_email,
                    'donation_type' => $request->donation_type,
                    'cause' => $request->cause,
                    'is_anonymous' => $request->is_anonymous ? 'true' : 'false',
                ],
            ]);

            // Create donation record
            $donation = Donation::create([
                'stripe_payment_intent_id' => $paymentIntent->id,
                'donor_name' => $request->donor_name,
                'donor_email' => $request->donor_email,
                'amount' => $request->amount,
                'currency' => 'USD',
                'donation_type' => $request->donation_type,
                'cause' => $request->cause,
                'status' => 'pending',
                'message' => $request->message,
                'is_anonymous' => $request->is_anonymous ?? false,
            ]);

            return response()->json([
                'clientSecret' => $paymentIntent->client_secret,
                'donation_id' => $donation->id,
            ]);
        } catch (\Exception $e) {
            Log::error('Payment Intent Creation Failed: ' . $e->getMessage());
            return response()->json(['error' => 'Payment processing failed'], 500);
        }
    }

    public function confirmPayment(Request $request)
    {
        $request->validate([
            'payment_intent_id' => 'required|string',
        ]);

        try {
            $paymentIntent = PaymentIntent::retrieve($request->payment_intent_id);
            
            $donation = Donation::where('stripe_payment_intent_id', $paymentIntent->id)->first();
            
            if (!$donation) {
                return response()->json(['error' => 'Donation not found'], 404);
            }

            if ($paymentIntent->status === 'succeeded') {
                $donation->update(['status' => 'completed']);
                
                return response()->json([
                    'success' => true,
                    'message' => 'Thank you for your donation!',
                    'donation' => $donation,
                ]);
            } else {
                $donation->update(['status' => 'failed']);
                
                return response()->json([
                    'success' => false,
                    'message' => 'Payment failed. Please try again.',
                ]);
            }
        } catch (\Exception $e) {
            Log::error('Payment Confirmation Failed: ' . $e->getMessage());
            return response()->json(['error' => 'Payment confirmation failed'], 500);
        }
    }
}
