import React from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';

export default function PublicLayout({ children, title = 'Meraj Foundation' }) {
    return (
        <div className="min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100">
            <Navbar />
            <main className="pt-20">{children}</main>
            <Footer />
        </div>
    );
}


