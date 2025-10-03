import React from 'react';
import { Head } from '@inertiajs/react';
import PublicLayout from '../Layouts/PublicLayout';

export default function News() {
    const posts = [
        { title: 'Flood Relief 2025', date: 'Sep 2025', excerpt: 'Emergency supplies delivered to 4,000 families.' },
        { title: 'New Learning Labs', date: 'Aug 2025', excerpt: 'Digital classrooms launched in 12 villages.' },
        { title: 'Health Camp Week', date: 'Jul 2025', excerpt: '1,500 people screened; 300 specialist referrals.' },
    ];
    return (
        <PublicLayout>
            <Head title="News" />
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16">
                <h1 className="text-3xl font-bold mb-8">Latest News</h1>
                <div className="grid gap-6 sm:grid-cols-2">
                    {posts.map((p) => (
                        <article key={p.title} className="rounded-xl border border-gray-200 dark:border-gray-800 p-6">
                            <div className="text-xs text-gray-500">{p.date}</div>
                            <h3 className="mt-1 font-semibold">{p.title}</h3>
                            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{p.excerpt}</p>
                        </article>
                    ))}
                </div>
            </div>
        </PublicLayout>
    );
}


