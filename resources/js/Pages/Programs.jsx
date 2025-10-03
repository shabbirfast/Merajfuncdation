import React from 'react';
import { Head } from '@inertiajs/react';
import PublicLayout from '../Layouts/PublicLayout';

const items = [
    { title: 'Education Access', body: 'Scholarships, school kits, after-school programs, e-learning.' },
    { title: 'Health & Nutrition', body: 'Medical camps, screenings, maternal and child health, meals.' },
    { title: 'Emergency Relief', body: 'Rapid disaster response with shelter, food, and essentials.' },
    { title: 'Livelihoods', body: 'Vocational training, micro-grants, job placement support.' },
    { title: 'Water & Sanitation', body: 'Clean water systems, sanitation facilities, hygiene workshops.' },
    { title: 'Child Protection', body: 'Safe spaces, safeguarding training, rights awareness.' },
];

export default function Programs() {
    return (
        <PublicLayout>
            <Head title="Programs" />
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
                <h1 className="text-3xl font-bold mb-8">Our Programs</h1>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((c) => (
                        <div key={c.title} className="rounded-xl border border-gray-200 dark:border-gray-800 p-6">
                            <h3 className="font-semibold mb-2">{c.title}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{c.body}</p>
                        </div>
                    ))}
                </div>
            </div>
        </PublicLayout>
    );
}


