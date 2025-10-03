import React from 'react';
import { Link } from '@inertiajs/react';

export default function Footer() {
    return (
        <footer className="mt-16 border-t border-gray-200 dark:border-gray-800">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 grid gap-10 md:grid-cols-4">
                <div>
                            <div className="flex items-center gap-3 font-bold text-lg mb-3">
                                <img src="/logo.svg" alt="Meraj Foundation" className="h-12 w-12" />
                                <span className="bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">Meraj Foundation</span>
                            </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Empowering communities through education, health, and relief programs.</p>
                </div>
                <div>
                    <h3 className="text-sm font-semibold mb-3">Explore</h3>
                    <ul className="space-y-2 text-sm">
                        <li><Link href={route('about')} className="hover:text-primary-600">About</Link></li>
                        <li><Link href={route('programs')} className="hover:text-primary-600">Programs</Link></li>
                        <li><Link href={route('impact')} className="hover:text-primary-600">Impact</Link></li>
                        <li><Link href={route('news')} className="hover:text-primary-600">News</Link></li>
                    </ul>
                </div>
                <div>
                    <h3 className="text-sm font-semibold mb-3">Get Involved</h3>
                    <ul className="space-y-2 text-sm">
                        <li><Link href={route('donate')} className="hover:text-primary-600">Donate</Link></li>
                        <li><Link href={route('volunteer')} className="hover:text-primary-600">Volunteer</Link></li>
                        <li><Link href={route('contact')} className="hover:text-primary-600">Contact</Link></li>
                    </ul>
                </div>
                <div>
                    <h3 className="text-sm font-semibold mb-3">Newsletter</h3>
                    <form className="flex gap-2">
                        <input type="email" placeholder="Your email" className="w-full rounded-md border border-gray-300 dark:border-gray-700 bg-transparent px-3 py-2 text-sm" />
                        <button type="submit" className="rounded-md bg-primary-600 px-3 py-2 text-sm font-semibold text-white hover:bg-primary-500">Join</button>
                    </form>
                </div>
            </div>
            <div className="py-6 text-center text-xs text-gray-500">© {new Date().getFullYear()} Meraj Foundation. All rights reserved.</div>
        </footer>
    );
}


