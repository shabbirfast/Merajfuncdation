import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AdminLayout from '../../Layouts/AdminLayout';

export default function AdminDashboard({ stats, recent_donations, donations_by_cause, monthly_trends, user }) {
    // Helper function to format currency
    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(amount || 0);
    };

    // Helper function to format numbers
    const formatNumber = (num) => {
        return new Intl.NumberFormat('en-US').format(num || 0);
    };

    return (
        <AdminLayout user={user}>
            <Head title="Admin Dashboard" />
            
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Dashboard
                </h1>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                    Welcome back, {user?.name}! Here's what's happening with your foundation.
                </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-6">
                {/* Total Donations */}
                <div className="bg-white dark:bg-gray-800 overflow-hidden shadow rounded-lg">
                    <div className="p-5">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <div className="w-8 h-8 bg-red-500 rounded-md flex items-center justify-center">
                                    <span className="text-white text-lg">💰</span>
                                </div>
                            </div>
                            <div className="ml-5 w-0 flex-1">
                                <dl>
                                    <dt className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">
                                        Total Donations
                                    </dt>
                                    <dd className="text-lg font-medium text-gray-900 dark:text-white">
                                        {formatNumber(stats?.total_donations)}
                                    </dd>
                                </dl>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Total Amount */}
                <div className="bg-white dark:bg-gray-800 overflow-hidden shadow rounded-lg">
                    <div className="p-5">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <div className="w-8 h-8 bg-green-500 rounded-md flex items-center justify-center">
                                    <span className="text-white text-lg">📈</span>
                                </div>
                            </div>
                            <div className="ml-5 w-0 flex-1">
                                <dl>
                                    <dt className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">
                                        Total Amount
                                    </dt>
                                    <dd className="text-lg font-medium text-gray-900 dark:text-white">
                                        {formatCurrency(stats?.total_amount)}
                                    </dd>
                                </dl>
                            </div>
                        </div>
                    </div>
                </div>

                {/* This Month */}
                <div className="bg-white dark:bg-gray-800 overflow-hidden shadow rounded-lg">
                    <div className="p-5">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <div className="w-8 h-8 bg-blue-500 rounded-md flex items-center justify-center">
                                    <span className="text-white text-lg">📅</span>
                                </div>
                            </div>
                            <div className="ml-5 w-0 flex-1">
                                <dl>
                                    <dt className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">
                                        This Month
                                    </dt>
                                    <dd className="text-lg font-medium text-gray-900 dark:text-white">
                                        {formatNumber(stats?.monthly_donations)}
                                    </dd>
                                </dl>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Monthly Amount */}
                <div className="bg-white dark:bg-gray-800 overflow-hidden shadow rounded-lg">
                    <div className="p-5">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <div className="w-8 h-8 bg-purple-500 rounded-md flex items-center justify-center">
                                    <span className="text-white text-lg">💎</span>
                                </div>
                            </div>
                            <div className="ml-5 w-0 flex-1">
                                <dl>
                                    <dt className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">
                                        Monthly Amount
                                    </dt>
                                    <dd className="text-lg font-medium text-gray-900 dark:text-white">
                                        {formatCurrency(stats?.monthly_amount)}
                                    </dd>
                                </dl>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Secondary Stats */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-6">
                <div className="bg-white dark:bg-gray-800 px-4 py-5 shadow rounded-lg overflow-hidden sm:p-6">
                    <div className="flex items-center">
                        <div className="flex-shrink-0">
                            <span className="text-2xl">⏳</span>
                        </div>
                        <div className="ml-5 w-0 flex-1">
                            <dl>
                                <dt className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">Pending</dt>
                                <dd className="text-lg font-medium text-yellow-600 dark:text-yellow-400">{formatNumber(stats?.pending_donations)}</dd>
                            </dl>
                        </div>
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-800 px-4 py-5 shadow rounded-lg overflow-hidden sm:p-6">
                    <div className="flex items-center">
                        <div className="flex-shrink-0">
                            <span className="text-2xl">❌</span>
                        </div>
                        <div className="ml-5 w-0 flex-1">
                            <dl>
                                <dt className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">Failed</dt>
                                <dd className="text-lg font-medium text-red-600 dark:text-red-400">{formatNumber(stats?.failed_donations)}</dd>
                            </dl>
                        </div>
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-800 px-4 py-5 shadow rounded-lg overflow-hidden sm:p-6">
                    <div className="flex items-center">
                        <div className="flex-shrink-0">
                            <span className="text-2xl">👥</span>
                        </div>
                        <div className="ml-5 w-0 flex-1">
                            <dl>
                                <dt className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">Total Users</dt>
                                <dd className="text-lg font-medium text-indigo-600 dark:text-indigo-400">{formatNumber(stats?.total_users)}</dd>
                            </dl>
                        </div>
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-800 px-4 py-5 shadow rounded-lg overflow-hidden sm:p-6">
                    <div className="flex items-center">
                        <div className="flex-shrink-0">
                            <span className="text-2xl">📊</span>
                        </div>
                        <div className="ml-5 w-0 flex-1">
                            <dl>
                                <dt className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">This Week</dt>
                                <dd className="text-lg font-medium text-pink-600 dark:text-pink-400">{formatCurrency(stats?.this_week_donations)}</dd>
                            </dl>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {/* Recent Donations */}
                <div className="bg-white dark:bg-gray-800 shadow rounded-lg">
                    <div className="px-4 py-5 sm:p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white">
                                Recent Donations
                            </h3>
                            <Link
                                href={route('admin.donations')}
                                className="text-sm text-red-600 hover:text-red-500 dark:text-red-400"
                            >
                                View all →
                            </Link>
                        </div>
                        <div className="flow-root">
                            {recent_donations && recent_donations.length > 0 ? (
                                <ul className="-mb-8">
                                    {recent_donations.slice(0, 5).map((donation, index) => (
                                        <li key={donation.id}>
                                            <div className="relative pb-8">
                                                {index !== recent_donations.slice(0, 5).length - 1 && (
                                                    <span className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-200 dark:bg-gray-600" aria-hidden="true" />
                                                )}
                                                <div className="relative flex space-x-3">
                                                    <div>
                                                        <span className="h-8 w-8 rounded-full bg-green-500 flex items-center justify-center ring-8 ring-white dark:ring-gray-800">
                                                            <span className="text-white text-sm">💰</span>
                                                        </span>
                                                    </div>
                                                    <div className="min-w-0 flex-1 pt-1.5 flex justify-between space-x-4">
                                                        <div>
                                                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                                                {donation.is_anonymous ? 'Anonymous' : donation.donor_name} donated{' '}
                                                                <span className="font-medium text-gray-900 dark:text-white">
                                                                    {formatCurrency(donation.amount)}
                                                                </span>
                                                            </p>
                                                        </div>
                                                        <div className="text-right text-sm whitespace-nowrap text-gray-500 dark:text-gray-400">
                                                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                                                donation.status === 'completed' ? 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100' :
                                                                donation.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-100' :
                                                                'bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-100'
                                                            }`}>
                                                                {donation.status}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="text-gray-500 dark:text-gray-400 text-center py-4">
                                    No donations yet
                                </p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Donations by Cause */}
                <div className="bg-white dark:bg-gray-800 shadow rounded-lg">
                    <div className="px-4 py-5 sm:p-6">
                        <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white mb-4">
                            Donations by Cause
                        </h3>
                        <div className="space-y-3">
                            {donations_by_cause && donations_by_cause.length > 0 ? (
                                donations_by_cause.map((cause, index) => (
                                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                                        <div>
                                            <p className="text-sm font-medium text-gray-900 dark:text-white capitalize">
                                                {cause.cause}
                                            </p>
                                            <p className="text-xs text-gray-500 dark:text-gray-400">
                                                {cause.count} donations
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm font-medium text-gray-900 dark:text-white">
                                                {formatCurrency(cause.total)}
                                            </p>
                                            <p className="text-xs text-gray-500 dark:text-gray-400">
                                                {((cause.total / (stats?.total_amount || 1)) * 100).toFixed(1)}%
                                            </p>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p className="text-gray-500 dark:text-gray-400 text-center py-4">
                                    No donations by cause yet
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="mt-6">
                <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white mb-4">
                    Quick Actions
                </h3>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <Link
                        href={route('admin.donations')}
                        className="relative group bg-white dark:bg-gray-800 p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-red-500 rounded-lg shadow hover:shadow-md transition-shadow"
                    >
                        <div>
                            <span className="rounded-lg inline-flex p-3 bg-red-50 text-red-700 ring-4 ring-white dark:bg-red-900 dark:text-red-300">
                                <span className="text-xl">💰</span>
                            </span>
                        </div>
                        <div className="mt-8">
                            <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                                Manage Donations
                            </h3>
                            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                                View and manage all donations
                            </p>
                        </div>
                    </Link>

                    <Link
                        href={route('donate')}
                        className="relative group bg-white dark:bg-gray-800 p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-green-500 rounded-lg shadow hover:shadow-md transition-shadow"
                    >
                        <div>
                            <span className="rounded-lg inline-flex p-3 bg-green-50 text-green-700 ring-4 ring-white dark:bg-green-900 dark:text-green-300">
                                <span className="text-xl">🧪</span>
                            </span>
                        </div>
                        <div className="mt-8">
                            <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                                Test Donation
                            </h3>
                            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                                Test the donation process
                            </p>
                        </div>
                    </Link>

                    <Link
                        href={route('home')}
                        className="relative group bg-white dark:bg-gray-800 p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-blue-500 rounded-lg shadow hover:shadow-md transition-shadow"
                    >
                        <div>
                            <span className="rounded-lg inline-flex p-3 bg-blue-50 text-blue-700 ring-4 ring-white dark:bg-blue-900 dark:text-blue-300">
                                <span className="text-xl">🌐</span>
                            </span>
                        </div>
                        <div className="mt-8">
                            <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                                View Website
                            </h3>
                            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                                Visit the public website
                            </p>
                        </div>
                    </Link>
                </div>
            </div>
        </AdminLayout>
    );
}