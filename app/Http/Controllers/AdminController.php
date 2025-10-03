<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Donation;
use App\Models\User;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class AdminController extends Controller
{
    public function __construct()
    {
        $this->middleware('auth');
    }

    public function dashboard()
    {
        $stats = [
            'total_donations' => Donation::where('status', 'completed')->count() ?: 0,
            'total_amount' => (float) Donation::where('status', 'completed')->sum('amount') ?: 0,
            'monthly_donations' => Donation::where('status', 'completed')
                ->whereMonth('created_at', now()->month)
                ->whereYear('created_at', now()->year)
                ->count() ?: 0,
            'monthly_amount' => (float) Donation::where('status', 'completed')
                ->whereMonth('created_at', now()->month)
                ->whereYear('created_at', now()->year)
                ->sum('amount') ?: 0,
            'pending_donations' => Donation::where('status', 'pending')->count() ?: 0,
            'failed_donations' => Donation::where('status', 'failed')->count() ?: 0,
            'total_users' => User::count() ?: 0,
            'this_week_donations' => (float) Donation::where('status', 'completed')
                ->whereBetween('created_at', [now()->startOfWeek(), now()->endOfWeek()])
                ->sum('amount') ?: 0,
        ];

        $recent_donations = Donation::with([])
            ->orderBy('created_at', 'desc')
            ->limit(10)
            ->get();

        $donations_by_cause = Donation::where('status', 'completed')
            ->select('cause', DB::raw('count(*) as count'), DB::raw('sum(amount) as total'))
            ->groupBy('cause')
            ->get();

        $monthly_trends = Donation::where('status', 'completed')
            ->select(DB::raw('MONTH(created_at) as month'), DB::raw('SUM(amount) as total'))
            ->whereYear('created_at', now()->year)
            ->groupBy('month')
            ->orderBy('month')
            ->get();

        return Inertia::render('Admin/Dashboard', [
            'stats' => $stats,
            'recent_donations' => $recent_donations,
            'donations_by_cause' => $donations_by_cause,
            'monthly_trends' => $monthly_trends,
            'user' => auth()->user(),
        ]);
    }

    public function donations(Request $request)
    {
        $query = Donation::query();

        // Filter by status
        if ($request->has('status') && $request->status !== 'all') {
            $query->where('status', $request->status);
        }

        // Filter by cause
        if ($request->has('cause') && $request->cause !== 'all') {
            $query->where('cause', $request->cause);
        }

        // Search
        if ($request->has('search') && $request->search) {
            $search = $request->search;
            $query->where(function($q) use ($search) {
                $q->where('donor_name', 'like', "%{$search}%")
                  ->orWhere('donor_email', 'like', "%{$search}%")
                  ->orWhere('stripe_payment_intent_id', 'like', "%{$search}%");
            });
        }

        $donations = $query->orderBy('created_at', 'desc')->paginate(20);

        return Inertia::render('Admin/Donations', [
            'donations' => $donations,
            'filters' => $request->only(['status', 'cause', 'search']),
            'user' => auth()->user(),
        ]);
    }

    public function updateDonation(Request $request, Donation $donation)
    {
        $request->validate([
            'status' => 'required|in:pending,completed,failed,cancelled',
        ]);

        $donation->update([
            'status' => $request->status,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Donation status updated successfully',
        ]);
    }

    public function deleteDonation(Donation $donation)
    {
        $donation->delete();

        return response()->json([
            'success' => true,
            'message' => 'Donation deleted successfully',
        ]);
    }

    public function users(Request $request)
    {
        $query = User::query();

        // Search
        if ($request->has('search') && $request->search) {
            $search = $request->search;
            $query->where(function($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%");
            });
        }

        $users = $query->orderBy('created_at', 'desc')->paginate(20);

        return Inertia::render('Admin/Users', [
            'users' => $users,
            'filters' => $request->only(['search']),
            'user' => auth()->user(),
        ]);
    }

    public function createUser(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:8|confirmed',
        ]);

        User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'email_verified_at' => now(),
        ]);

        return response()->json([
            'success' => true,
            'message' => 'User created successfully',
        ]);
    }

    public function updateUser(Request $request, User $user)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users,email,' . $user->id,
            'password' => 'nullable|string|min:8|confirmed',
        ]);

        $data = [
            'name' => $request->name,
            'email' => $request->email,
        ];

        if ($request->password) {
            $data['password'] = Hash::make($request->password);
        }

        $user->update($data);

        return response()->json([
            'success' => true,
            'message' => 'User updated successfully',
        ]);
    }

    public function deleteUser(User $user)
    {
        $user->delete();

        return response()->json([
            'success' => true,
            'message' => 'User deleted successfully',
        ]);
    }

    public function settings()
    {
        return Inertia::render('Admin/Settings', [
            'user' => auth()->user(),
        ]);
    }

    public function updateSettings(Request $request)
    {
        $request->validate([
            'app_name' => 'required|string|max:255',
            'app_email' => 'required|email|max:255',
            'stripe_key' => 'required|string',
            'stripe_secret' => 'required|string',
        ]);

        // Update .env file or use a settings table
        // For now, just return success
        return response()->json([
            'success' => true,
            'message' => 'Settings updated successfully',
        ]);
    }

    public function reports()
    {
        $stats = [
            'total_donations' => Donation::where('status', 'completed')->count(),
            'total_amount' => Donation::where('status', 'completed')->sum('amount'),
            'average_donation' => Donation::where('status', 'completed')->avg('amount'),
            'top_donor' => Donation::where('status', 'completed')
                ->select('donor_name', DB::raw('SUM(amount) as total'))
                ->groupBy('donor_name')
                ->orderBy('total', 'desc')
                ->first(),
        ];

        $monthly_data = Donation::where('status', 'completed')
            ->select(
                DB::raw('YEAR(created_at) as year'),
                DB::raw('MONTH(created_at) as month'),
                DB::raw('COUNT(*) as count'),
                DB::raw('SUM(amount) as total')
            )
            ->groupBy('year', 'month')
            ->orderBy('year', 'desc')
            ->orderBy('month', 'desc')
            ->limit(12)
            ->get();

        return Inertia::render('Admin/Reports', [
            'stats' => $stats,
            'monthly_data' => $monthly_data,
            'user' => auth()->user(),
        ]);
    }
}
