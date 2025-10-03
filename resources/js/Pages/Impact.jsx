import React from 'react';
import { Head } from '@inertiajs/react';
import PublicLayout from '../Layouts/PublicLayout';

export default function Impact() {
    const stats = [
        { k: 'People Reached', v: '250k+' },
        { k: 'Volunteers', v: '5,200+' },
        { k: 'Communities', v: '180+' },
        { k: 'Meals Served', v: '1.2M+' },
    ];
    return (
        <PublicLayout>
            <Head title="Impact" />
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
                <h1 className="text-3xl font-bold mb-8">Our Impact</h1>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {stats.map((s) => (
                        <div key={s.k} className="rounded-xl border border-gray-200 dark:border-gray-800 p-6 text-center">
                            <div className="text-3xl font-extrabold text-emerald-600">{s.v}</div>
                            <div className="mt-1 text-sm">{s.k}</div>
                        </div>
                    ))}
                </div>
            </div>
        </PublicLayout>
    );
}


