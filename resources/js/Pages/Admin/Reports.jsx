import React from 'react';
import { Head } from '@inertiajs/react';
import AdminLayout from '../../Layouts/AdminLayout';

export default function AdminReports({ stats, monthly_data }) {
    return (
        <AdminLayout>
            <Head title="Reports & Analytics" />
            <div className="space-y-6">
                {/* Overview Stats */}
                <div className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg">
                    <div className="p-6 text-gray-900 dark:text-gray-100">
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                            Reports & Analytics
                        </h1>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                            <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-blue-100 text-sm font-medium">Total Donations</p>
                                        <p className="text-3xl font-bold">{stats.total_donations}</p>
                                    </div>
                                    <div className="text-4xl opacity-80">💰</div>
                                </div>
                            </div>

                            <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-green-100 text-sm font-medium">Total Amount</p>
                                        <p className="text-3xl font-bold">${stats.total_amount.toLocaleString()}</p>
                                    </div>
                                    <div className="text-4xl opacity-80">📈</div>
                                </div>
                            </div>

                            <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-6 text-white">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-purple-100 text-sm font-medium">Average Donation</p>
                                        <p className="text-3xl font-bold">${stats.average_donation ? stats.average_donation.toFixed(2) : '0.00'}</p>
                                    </div>
                                    <div className="text-4xl opacity-80">📊</div>
                                </div>
                            </div>

                            <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-6 text-white">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-orange-100 text-sm font-medium">Top Donor</p>
                                        <p className="text-lg font-bold">{stats.top_donor ? stats.top_donor.donor_name : 'N/A'}</p>
                                        <p className="text-sm opacity-90">
                                            {stats.top_donor ? `$${stats.top_donor.total.toLocaleString()}` : ''}
                                        </p>
                                    </div>
                                    <div className="text-4xl opacity-80">👑</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Monthly Trends */}
                <div className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg">
                    <div className="p-6 text-gray-900 dark:text-gray-100">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                            Monthly Donation Trends
                        </h2>
                        
                        {monthly_data.length > 0 ? (
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                                    <thead className="bg-gray-50 dark:bg-gray-700">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                                Month
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                                Year
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                                Donations
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                                Total Amount
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                                Average
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                                        {monthly_data.map((data, index) => (
                                            <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                                                    {new Date(data.year, data.month - 1).toLocaleDateString('en-US', { month: 'long' })}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                                                    {data.year}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                                                    {data.count}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                                                    ${data.total.toLocaleString()}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                                                    ${(data.total / data.count).toFixed(2)}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <div className="text-center py-12">
                                <div className="text-6xl mb-4">📊</div>
                                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                                    No Data Available
                                </h3>
                                <p className="text-gray-500 dark:text-gray-400">
                                    Start accepting donations to see analytics and reports.
                                </p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg">
                    <div className="p-6 text-gray-900 dark:text-gray-100">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                            Quick Actions
                        </h2>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-lg p-6">
                                <div className="flex items-center mb-4">
                                    <div className="text-3xl mr-3">📊</div>
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                        Export Data
                                    </h3>
                                </div>
                                <p className="text-gray-600 dark:text-gray-400 mb-4">
                                    Export donation data to CSV for external analysis.
                                </p>
                                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                                    Export CSV
                                </button>
                            </div>
                            
                            <div className="bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-lg p-6">
                                <div className="flex items-center mb-4">
                                    <div className="text-3xl mr-3">📧</div>
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                        Email Report
                                    </h3>
                                </div>
                                <p className="text-gray-600 dark:text-gray-400 mb-4">
                                    Send monthly report to stakeholders via email.
                                </p>
                                <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
                                    Send Report
                                </button>
                            </div>
                            
                            <div className="bg-gradient-to-r from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-lg p-6">
                                <div className="flex items-center mb-4">
                                    <div className="text-3xl mr-3">📈</div>
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                        Generate Chart
                                    </h3>
                                </div>
                                <p className="text-gray-600 dark:text-gray-400 mb-4">
                                    Create visual charts for presentations.
                                </p>
                                <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors">
                                    Create Chart
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Performance Metrics */}
                <div className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg">
                    <div className="p-6 text-gray-900 dark:text-gray-100">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                            Performance Metrics
                        </h2>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            <div className="text-center">
                                <div className="text-3xl font-bold text-primary-600 mb-2">
                                    {stats.total_donations > 0 ? '100%' : '0%'}
                                </div>
                                <div className="text-sm text-gray-600 dark:text-gray-400">
                                    Success Rate
                                </div>
                            </div>
                            
                            <div className="text-center">
                                <div className="text-3xl font-bold text-green-600 mb-2">
                                    ${stats.average_donation ? stats.average_donation.toFixed(0) : '0'}
                                </div>
                                <div className="text-sm text-gray-600 dark:text-gray-400">
                                    Avg. Donation
                                </div>
                            </div>
                            
                            <div className="text-center">
                                <div className="text-3xl font-bold text-blue-600 mb-2">
                                    {monthly_data.length}
                                </div>
                                <div className="text-sm text-gray-600 dark:text-gray-400">
                                    Active Months
                                </div>
                            </div>
                            
                            <div className="text-center">
                                <div className="text-3xl font-bold text-purple-600 mb-2">
                                    {stats.top_donor ? '1' : '0'}
                                </div>
                                <div className="text-sm text-gray-600 dark:text-gray-400">
                                    Top Donors
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
