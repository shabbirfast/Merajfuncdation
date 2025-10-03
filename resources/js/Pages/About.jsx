import React from 'react';
import { Head } from '@inertiajs/react';
import PublicLayout from '../Layouts/PublicLayout';

export default function About() {
    return (
        <PublicLayout>
            <Head title="About" />
            <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16 space-y-6">
                <h1 className="text-3xl font-bold">About Meraj Foundation</h1>
                <p className="text-gray-600 dark:text-gray-300">
                    Founded to uplift vulnerable communities, Meraj Foundation is a non-profit organization
                    focused on education, healthcare, livelihood, and humanitarian relief. We partner with
                    local leaders and global supporters to deliver scalable, transparent, and data-driven impact.
                </p>
                <h2 className="text-xl font-semibold">Our Mission</h2>
                <p className="text-gray-600 dark:text-gray-300">
                    To enable dignified lives by expanding access to essential services and opportunities
                    for children, women, and marginalized communities.
                </p>
                <h2 className="text-xl font-semibold">Our Values</h2>
                <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 space-y-1">
                    <li>Humanity first</li>
                    <li>Equity and inclusion</li>
                    <li>Transparency and accountability</li>
                    <li>Innovation for good</li>
                </ul>
            </div>
        </PublicLayout>
    );
}


