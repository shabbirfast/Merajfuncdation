import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link } from '@inertiajs/react';

export default function Guest({ children }) {
    return (
        <div className="min-h-screen flex flex-col sm:justify-center items-center pt-6 sm:pt-0 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
            <div className="mb-8">
                <Link href="/" className="flex items-center space-x-3">
                    <img src="/logo.svg" alt="Meraj Foundation" className="w-16 h-16" />
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Meraj Foundation</h1>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Admin Login</p>
                    </div>
                </Link>
            </div>

            <div className="w-full sm:max-w-md mt-6 px-8 py-8 bg-white dark:bg-gray-800 shadow-2xl overflow-hidden sm:rounded-2xl border border-gray-200 dark:border-gray-700">
                {children}
            </div>
        </div>
    );
}
