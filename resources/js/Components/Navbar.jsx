import React, { useState } from 'react';
import { Link } from '@inertiajs/react';

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const nav = [
        { href: route('home'), label: 'Home' },
        { href: route('about'), label: 'About' },
        { href: route('programs'), label: 'Programs' },
        { href: route('impact'), label: 'Impact' },
        { href: route('news'), label: 'News' },
        { href: route('contact'), label: 'Contact' },
    ];

    return (
        <header className="fixed inset-x-0 top-0 z-50 backdrop-blur bg-white/80 dark:bg-gray-900/60 border-b border-gray-200/70 dark:border-gray-800">
            <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Top">
                <div className="flex h-16 items-center justify-between">
                            <Link href={route('home')} className="flex items-center gap-3 font-bold text-xl">
                                <img src="/logo.svg" alt="Meraj Foundation" className="h-14 w-14" />
                                <span className="bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">Meraj Foundation</span>
                            </Link>
                    <div className="hidden md:flex items-center gap-8">
                        {nav.map((item) => (
                            <Link key={item.label} href={item.href} className="text-sm font-medium hover:text-primary-600">
                                {item.label}
                            </Link>
                        ))}
                        <div className="flex items-center gap-4">
                            <Link href={route('login')} className="text-sm font-medium hover:text-primary-600">
                                Login
                            </Link>
                            <Link href={route('donate')} className="inline-flex items-center rounded-md bg-primary-600 px-3 py-2 text-sm font-semibold text-white shadow hover:bg-primary-500">
                                Donate
                            </Link>
                        </div>
                    </div>
                    <button className="md:hidden p-2" onClick={() => setOpen(!open)} aria-label="Toggle menu">
                        <span className="block h-0.5 w-6 bg-current mb-1"></span>
                        <span className="block h-0.5 w-6 bg-current mb-1"></span>
                        <span className="block h-0.5 w-6 bg-current"></span>
                    </button>
                </div>
                {open && (
                    <div className="md:hidden pb-4 space-y-2">
                        {nav.map((item) => (
                            <Link key={item.label} href={item.href} className="block py-2 text-sm font-medium" onClick={() => setOpen(false)}>
                                {item.label}
                            </Link>
                        ))}
                        <div className="flex flex-col gap-2 pt-2">
                            <Link href={route('login')} className="block py-2 text-sm font-medium hover:text-primary-600" onClick={() => setOpen(false)}>
                                Login
                            </Link>
                            <Link href={route('donate')} className="inline-flex items-center rounded-md bg-primary-600 px-3 py-2 text-sm font-semibold text-white shadow hover:bg-primary-500">
                                Donate
                            </Link>
                        </div>
                    </div>
                )}
            </nav>
        </header>
    );
}


