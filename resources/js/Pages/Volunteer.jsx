import React from 'react';
import { Head } from '@inertiajs/react';
import PublicLayout from '../Layouts/PublicLayout';

export default function Volunteer() {
    return (
        <PublicLayout>
            <Head title="Volunteer" />
            <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16 space-y-6">
                <h1 className="text-3xl font-bold">Volunteer with Us</h1>
                <p className="text-gray-600 dark:text-gray-300">
                    Join our network of passionate volunteers. Contribute your time and skills to create real change.
                </p>
                <form className="space-y-4">
                    <input className="w-full rounded-md border border-gray-300 dark:border-gray-700 bg-transparent px-3 py-2 text-sm" placeholder="Full name" />
                    <input type="email" className="w-full rounded-md border border-gray-300 dark:border-gray-700 bg-transparent px-3 py-2 text-sm" placeholder="Email" />
                    <textarea className="w-full rounded-md border border-gray-300 dark:border-gray-700 bg-transparent px-3 py-2 text-sm" rows="4" placeholder="How would you like to help?" />
                    <button type="button" className="rounded-md bg-primary-600 px-5 py-3 text-white font-semibold hover:bg-primary-500">Submit Interest</button>
                </form>
            </div>
        </PublicLayout>
    );
}


