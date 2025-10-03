import React, { useState, useEffect } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import PublicLayout from '../Layouts/PublicLayout';

export default function Checkout({ amount, donationType, cause, stripeKey }) {
    const [stripe, setStripe] = useState(null);
    const [elements, setElements] = useState(null);
    const [cardElement, setCardElement] = useState(null);
    const [processing, setProcessing] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);

    const { data, setData, post, processing: formProcessing, errors } = useForm({
        amount: amount || 0,
        donor_name: '',
        donor_email: '',
        donation_type: donationType || 'one-time',
        cause: cause || 'general',
        message: '',
        is_anonymous: false,
    });

    useEffect(() => {
        if (window.Stripe) {
            setStripe(window.Stripe(stripeKey));
        } else {
            const script = document.createElement('script');
            script.src = 'https://js.stripe.com/v3/';
            script.onload = () => setStripe(window.Stripe(stripeKey));
            document.head.appendChild(script);
        }
    }, [stripeKey]);

    useEffect(() => {
        if (stripe) {
            const elements = stripe.elements();
            setElements(elements);
            
            const card = elements.create('card', {
                style: {
                    base: {
                        fontSize: '16px',
                        color: '#424770',
                        '::placeholder': {
                            color: '#aab7c4',
                        },
                    },
                },
            });
            
            card.mount('#card-element');
            setCardElement(card);

            card.on('change', (event) => {
                if (event.error) {
                    setError(event.error.message);
                } else {
                    setError(null);
                }
            });
        }
    }, [stripe]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setProcessing(true);
        setError(null);

        try {
            // Create payment intent
            const response = await fetch('/checkout/create-payment-intent', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').getAttribute('content'),
                },
                body: JSON.stringify(data),
            });

            const { clientSecret, donation_id } = await response.json();

            if (!response.ok) {
                throw new Error('Failed to create payment intent');
            }

            // Confirm payment
            const { error: stripeError, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
                payment_method: {
                    card: cardElement,
                },
            });

            if (stripeError) {
                setError(stripeError.message);
                setProcessing(false);
            } else if (paymentIntent.status === 'succeeded') {
                // Confirm payment on server
                const confirmResponse = await fetch('/checkout/confirm-payment', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').getAttribute('content'),
                    },
                    body: JSON.stringify({
                        payment_intent_id: paymentIntent.id,
                    }),
                });

                const confirmData = await confirmResponse.json();
                
                if (confirmData.success) {
                    setSuccess(true);
                } else {
                    setError(confirmData.message || 'Payment confirmation failed');
                }
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setProcessing(false);
        }
    };

    if (success) {
        return (
            <PublicLayout>
                <Head title="Donation Successful" />
                <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
                    <div className="max-w-md w-full space-y-8 text-center">
                        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
                            <div className="text-6xl mb-6">🎉</div>
                            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                                Thank You!
                            </h2>
                            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                                Your donation of <span className="font-bold text-primary-600">${data.amount}</span> has been processed successfully.
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">
                                You will receive a confirmation email shortly.
                            </p>
                            <div className="space-y-4">
                                <Link
                                    href={route('home')}
                                    className="w-full bg-primary-600 text-white px-6 py-3 rounded-xl hover:bg-primary-700 transition-colors"
                                >
                                    Return to Home
                                </Link>
                                <Link
                                    href={route('donate')}
                                    className="w-full border-2 border-primary-600 text-primary-600 px-6 py-3 rounded-xl hover:bg-primary-50 transition-colors"
                                >
                                    Make Another Donation
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </PublicLayout>
        );
    }

    return (
        <PublicLayout>
            <Head title="Checkout" />
            <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-100 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900 py-12">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                            Complete Your Donation
                        </h1>
                        <p className="text-xl text-gray-600 dark:text-gray-300">
                            Help us make a difference in the world
                        </p>
                    </div>

                    <div className="grid gap-8 lg:grid-cols-2">
                        {/* Donation Summary */}
                        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8">
                            <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Donation Summary</h2>
                            
                            <div className="space-y-4 mb-8">
                                <div className="flex justify-between items-center py-3 border-b border-gray-200 dark:border-gray-600">
                                    <span className="text-gray-600 dark:text-gray-400">Amount</span>
                                    <span className="text-2xl font-bold text-primary-600">${data.amount}</span>
                                </div>
                                <div className="flex justify-between items-center py-3 border-b border-gray-200 dark:border-gray-600">
                                    <span className="text-gray-600 dark:text-gray-400">Type</span>
                                    <span className="capitalize">{data.donation_type}</span>
                                </div>
                                <div className="flex justify-between items-center py-3 border-b border-gray-200 dark:border-gray-600">
                                    <span className="text-gray-600 dark:text-gray-400">Cause</span>
                                    <span className="capitalize">{data.cause}</span>
                                </div>
                            </div>

                            <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-6">
                                <h3 className="font-semibold text-green-800 dark:text-green-200 mb-2">Your Impact</h3>
                                <p className="text-sm text-green-700 dark:text-green-300">
                                    {data.amount >= 25 && data.amount < 50 && "Feed 5 children for a day"}
                                    {data.amount >= 50 && data.amount < 100 && "Provide school supplies for 2 children"}
                                    {data.amount >= 100 && data.amount < 250 && "Support a family for a week"}
                                    {data.amount >= 250 && data.amount < 500 && "Fund a community garden project"}
                                    {data.amount >= 500 && "Support emergency relief efforts"}
                                    {data.amount < 25 && "Every dollar makes a difference"}
                                </p>
                            </div>
                        </div>

                        {/* Payment Form */}
                        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8">
                            <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Payment Information</h2>
                            
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Full Name *
                                    </label>
                                    <input
                                        type="text"
                                        value={data.donor_name}
                                        onChange={(e) => setData('donor_name', e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                        required
                                    />
                                    {errors.donor_name && <p className="text-red-500 text-sm mt-1">{errors.donor_name}</p>}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Email Address *
                                    </label>
                                    <input
                                        type="email"
                                        value={data.donor_email}
                                        onChange={(e) => setData('donor_email', e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                        required
                                    />
                                    {errors.donor_email && <p className="text-red-500 text-sm mt-1">{errors.donor_email}</p>}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Message (Optional)
                                    </label>
                                    <textarea
                                        value={data.message}
                                        onChange={(e) => setData('message', e.target.value)}
                                        rows={3}
                                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                        placeholder="Share why you're donating..."
                                    />
                                </div>

                                <div className="flex items-center">
                                    <input
                                        type="checkbox"
                                        id="is_anonymous"
                                        checked={data.is_anonymous}
                                        onChange={(e) => setData('is_anonymous', e.target.checked)}
                                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                                    />
                                    <label htmlFor="is_anonymous" className="ml-2 block text-sm text-gray-700 dark:text-gray-300">
                                        Make this donation anonymous
                                    </label>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Card Information *
                                    </label>
                                    <div className="px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700">
                                        <div id="card-element"></div>
                                    </div>
                                    {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
                                </div>

                                <button
                                    type="submit"
                                    disabled={processing || formProcessing}
                                    className="w-full bg-gradient-to-r from-primary-600 to-primary-700 text-white font-bold py-4 px-8 rounded-xl hover:from-primary-700 hover:to-primary-800 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                                >
                                    {processing ? 'Processing...' : `Donate $${data.amount}`}
                                </button>

                                <p className="text-xs text-gray-500 text-center">
                                    Secure payment processing by Stripe • Your payment information is encrypted and secure
                                </p>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </PublicLayout>
    );
}
