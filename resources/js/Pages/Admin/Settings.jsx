import React, { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import AdminLayout from '../../Layouts/AdminLayout';

export default function AdminSettings() {
    const [showStripeKeys, setShowStripeKeys] = useState(false);

    const { data, setData, patch, processing, errors } = useForm({
        app_name: 'Meraj Foundation',
        app_email: 'admin@merajfoundation.org',
        stripe_key: 'pk_test_your_stripe_public_key_here',
        stripe_secret: 'sk_test_your_stripe_secret_key_here',
        stripe_webhook_secret: 'whsec_your_webhook_secret_here',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        patch(route('admin.settings.update'), {
            onSuccess: () => {
                // Show success message
            }
        });
    };

    return (
        <AdminLayout>
            <Head title="Settings" />
            <div className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg">
                <div className="p-6 text-gray-900 dark:text-gray-100">
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                            Settings
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400">
                            Manage your application settings and configuration
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        {/* General Settings */}
                        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6">
                            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                                General Settings
                            </h2>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Application Name
                                    </label>
                                    <input
                                        type="text"
                                        value={data.app_name}
                                        onChange={(e) => setData('app_name', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                                    />
                                    {errors.app_name && <p className="text-red-500 text-sm mt-1">{errors.app_name}</p>}
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Contact Email
                                    </label>
                                    <input
                                        type="email"
                                        value={data.app_email}
                                        onChange={(e) => setData('app_email', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                                    />
                                    {errors.app_email && <p className="text-red-500 text-sm mt-1">{errors.app_email}</p>}
                                </div>
                            </div>
                        </div>

                        {/* Payment Settings */}
                        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                                    Payment Settings
                                </h2>
                                <button
                                    type="button"
                                    onClick={() => setShowStripeKeys(!showStripeKeys)}
                                    className="text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
                                >
                                    {showStripeKeys ? 'Hide' : 'Show'} Stripe Keys
                                </button>
                            </div>
                            
                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Stripe Public Key
                                    </label>
                                    <input
                                        type={showStripeKeys ? 'text' : 'password'}
                                        value={data.stripe_key}
                                        onChange={(e) => setData('stripe_key', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                                        placeholder="pk_test_..."
                                    />
                                    {errors.stripe_key && <p className="text-red-500 text-sm mt-1">{errors.stripe_key}</p>}
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Stripe Secret Key
                                    </label>
                                    <input
                                        type={showStripeKeys ? 'text' : 'password'}
                                        value={data.stripe_secret}
                                        onChange={(e) => setData('stripe_secret', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                                        placeholder="sk_test_..."
                                    />
                                    {errors.stripe_secret && <p className="text-red-500 text-sm mt-1">{errors.stripe_secret}</p>}
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Stripe Webhook Secret
                                    </label>
                                    <input
                                        type={showStripeKeys ? 'text' : 'password'}
                                        value={data.stripe_webhook_secret}
                                        onChange={(e) => setData('stripe_webhook_secret', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                                        placeholder="whsec_..."
                                    />
                                    {errors.stripe_webhook_secret && <p className="text-red-500 text-sm mt-1">{errors.stripe_webhook_secret}</p>}
                                </div>
                            </div>
                            
                            <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                                <h3 className="text-sm font-medium text-blue-800 dark:text-blue-200 mb-2">
                                    How to get your Stripe keys:
                                </h3>
                                <ol className="text-sm text-blue-700 dark:text-blue-300 space-y-1 list-decimal list-inside">
                                    <li>Sign up for a Stripe account at <a href="https://stripe.com" target="_blank" className="underline">stripe.com</a></li>
                                    <li>Go to your Stripe Dashboard</li>
                                    <li>Navigate to Developers → API Keys</li>
                                    <li>Copy your Publishable key and Secret key</li>
                                    <li>For webhooks, go to Developers → Webhooks and create an endpoint</li>
                                </ol>
                            </div>
                        </div>

                        {/* Database Settings */}
                        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6">
                            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                                Database Information
                            </h2>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Database Name
                                    </label>
                                    <input
                                        type="text"
                                        value="ema"
                                        disabled
                                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-100 dark:bg-gray-600 text-gray-500 dark:text-gray-400"
                                    />
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Connection Status
                                    </label>
                                    <div className="flex items-center">
                                        <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                                        <span className="text-sm text-green-600 dark:text-green-400">Connected</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* System Information */}
                        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6">
                            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                                System Information
                            </h2>
                            
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Laravel Version
                                    </label>
                                    <input
                                        type="text"
                                        value="10.x"
                                        disabled
                                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-100 dark:bg-gray-600 text-gray-500 dark:text-gray-400"
                                    />
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        PHP Version
                                    </label>
                                    <input
                                        type="text"
                                        value="8.1+"
                                        disabled
                                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-100 dark:bg-gray-600 text-gray-500 dark:text-gray-400"
                                    />
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Environment
                                    </label>
                                    <input
                                        type="text"
                                        value="Local"
                                        disabled
                                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-100 dark:bg-gray-600 text-gray-500 dark:text-gray-400"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Save Button */}
                        <div className="flex justify-end">
                            <button
                                type="submit"
                                disabled={processing}
                                className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {processing ? 'Saving...' : 'Save Settings'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AdminLayout>
    );
}
