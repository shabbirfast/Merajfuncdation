import React, { useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';

export default function AdminLayout({ user, children }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const { url } = usePage();

    const handleLogout = (e) => {
        e.preventDefault();
        router.post('/logout');
    };

    const navigation = [
        { name: 'Dashboard', href: route('admin.dashboard'), icon: '📊', route: 'admin.dashboard' },
        { name: 'Donations', href: route('admin.donations'), icon: '💰', route: 'admin.donations' },
        { name: 'Users', href: route('admin.users'), icon: '👥', route: 'admin.users' },
        { name: 'Settings', href: route('admin.settings'), icon: '⚙️', route: 'admin.settings' },
        { name: 'Reports', href: route('admin.reports'), icon: '📈', route: 'admin.reports' },
    ];

    return (
        <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
            <Head title="Admin Panel" />
            
            {/* Sidebar */}
            <div className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-800 shadow-xl transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0`}>
                {/* Logo */}
                <div className="flex items-center justify-center h-16 px-4 bg-red-600 border-b border-red-700">
                    <div className="flex items-center">
                        <img src="/logo.svg" alt="Meraj Foundation" className="h-8 w-8 mr-2" />
                        <span className="text-white font-bold text-lg">Admin Panel</span>
                    </div>
                </div>
                
                {/* Navigation */}
                <nav className="mt-5 px-2">
                    <div className="space-y-1">
                        {navigation.map((item) => {
                            const isActive = url.startsWith('/' + item.route.replace('.', '/'));
                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors duration-150 ${
                                        isActive
                                            ? 'bg-red-100 text-red-900 dark:bg-red-900 dark:text-red-100'
                                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white'
                                    }`}
                                >
                                    <span className="mr-3 text-lg">{item.icon}</span>
                                    {item.name}
                                </Link>
                            );
                        })}
                    </div>
                </nav>

                {/* User Info */}
                <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex items-center mb-3">
                        <div className="flex-shrink-0">
                            <div className="h-8 w-8 rounded-full bg-red-500 flex items-center justify-center">
                                <span className="text-white font-medium text-sm">
                                    {user?.name?.charAt(0) || 'A'}
                                </span>
                            </div>
                        </div>
                        <div className="ml-3 flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                                {user?.name || 'Admin'}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                                {user?.email || 'admin@example.com'}
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center justify-center px-3 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md transition-colors duration-150"
                    >
                        <span className="mr-2">🚪</span>
                        Logout
                    </button>
                </div>
            </div>

            {/* Main content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Top bar */}
                <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
                    <div className="flex items-center justify-between px-4 py-4">
                        <div className="flex items-center">
                            <button
                                type="button"
                                className="lg:hidden -ml-0.5 -mt-0.5 h-12 w-12 inline-flex items-center justify-center rounded-md text-gray-500 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-red-500"
                                onClick={() => setSidebarOpen(true)}
                            >
                                <span className="sr-only">Open sidebar</span>
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                                </svg>
                            </button>
                        </div>
                        <div className="flex items-center space-x-4">
                            <Link
                                href={route('home')}
                                className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-gray-500 bg-white hover:text-gray-700 focus:outline-none transition ease-in-out duration-150"
                            >
                                <span className="mr-2">🌐</span>
                                View Website
                            </Link>
                        </div>
                    </div>
                </header>

                {/* Page content */}
                <main className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-900">
                    <div className="p-6">
                        {children}
                    </div>
                </main>
            </div>

            {/* Mobile sidebar overlay */}
            {sidebarOpen && (
                <div className="fixed inset-0 z-40 lg:hidden" onClick={() => setSidebarOpen(false)}>
                    <div className="fixed inset-0 bg-gray-600 bg-opacity-75" />
                </div>
            )}
        </div>
    );
}