import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import PublicLayout from '../Layouts/PublicLayout';

export default function Donate() {
    const [selectedAmount, setSelectedAmount] = useState(0);
    const [customAmount, setCustomAmount] = useState('');
    const [donationType, setDonationType] = useState('one-time');
    const [selectedCause, setSelectedCause] = useState('general');

    const presetAmounts = [25, 50, 100, 250, 500, 1000];
    
    const causes = [
        { id: 'general', name: 'General Fund', icon: '🌟', description: 'Support our overall mission' },
        { id: 'food', name: 'Food Relief', icon: '🍞', description: 'Feed families in need' },
        { id: 'education', name: 'Education', icon: '📚', description: 'Support children\'s learning' },
        { id: 'healthcare', name: 'Healthcare', icon: '🏥', description: 'Provide medical assistance' },
        { id: 'emergency', name: 'Emergency Aid', icon: '🚨', description: 'Crisis response and relief' }
    ];

    const impactExamples = {
        25: { meals: 5, children: 1, description: 'Feed 5 children for a day' },
        50: { meals: 10, children: 2, description: 'Provide school supplies for 2 children' },
        100: { meals: 20, children: 4, description: 'Support a family for a week' },
        250: { meals: 50, children: 10, description: 'Fund a community garden project' },
        500: { meals: 100, children: 20, description: 'Support emergency relief efforts' },
        1000: { meals: 200, children: 40, description: 'Fund a mobile health clinic' }
    };

    const getImpact = (amount) => {
        if (amount <= 25) return impactExamples[25];
        if (amount <= 50) return impactExamples[50];
        if (amount <= 100) return impactExamples[100];
        if (amount <= 250) return impactExamples[250];
        if (amount <= 500) return impactExamples[500];
        return impactExamples[1000];
    };

    const currentImpact = getImpact(selectedAmount || parseInt(customAmount) || 0);

    return (
        <PublicLayout>
            <Head title="Donate" />
            
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-primary-50 via-white to-primary-100 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900 py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">
                            Make a Difference Today
                        </h1>
                        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
                            Your donation directly impacts lives around the world. Choose how you want to help and see the real difference your contribution makes.
                        </p>
                    </div>
                </div>
            </section>

            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid gap-8 lg:grid-cols-3">
                    {/* Donation Form */}
                    <div className="lg:col-span-2">
                        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8">
                            <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Choose Your Impact</h2>
                            
                            {/* Donation Type */}
                            <div className="mb-8">
                                <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Donation Type</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <button
                                        onClick={() => setDonationType('one-time')}
                                        className={`p-4 rounded-xl border-2 transition-all ${
                                            donationType === 'one-time'
                                                ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                                                : 'border-gray-200 dark:border-gray-600 hover:border-primary-300'
                                        }`}
                                    >
                                        <div className="text-2xl mb-2">💝</div>
                                        <div className="font-semibold">One-time</div>
                                        <div className="text-sm text-gray-600 dark:text-gray-400">Single donation</div>
                                    </button>
                                    <button
                                        onClick={() => setDonationType('monthly')}
                                        className={`p-4 rounded-xl border-2 transition-all ${
                                            donationType === 'monthly'
                                                ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                                                : 'border-gray-200 dark:border-gray-600 hover:border-primary-300'
                                        }`}
                                    >
                                        <div className="text-2xl mb-2">🔄</div>
                                        <div className="font-semibold">Monthly</div>
                                        <div className="text-sm text-gray-600 dark:text-gray-400">Recurring support</div>
                                    </button>
                                </div>
                            </div>

                            {/* Cause Selection */}
                            <div className="mb-8">
                                <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Choose Your Cause</h3>
                                <div className="grid gap-3">
                                    {causes.map((cause) => (
                                        <button
                                            key={cause.id}
                                            onClick={() => setSelectedCause(cause.id)}
                                            className={`p-4 rounded-xl border-2 transition-all text-left ${
                                                selectedCause === cause.id
                                                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                                                    : 'border-gray-200 dark:border-gray-600 hover:border-primary-300'
                                            }`}
                                        >
                                            <div className="flex items-center">
                                                <div className="text-2xl mr-4">{cause.icon}</div>
                                                <div>
                                                    <div className="font-semibold text-gray-900 dark:text-white">{cause.name}</div>
                                                    <div className="text-sm text-gray-600 dark:text-gray-400">{cause.description}</div>
                                                </div>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Amount Selection */}
                            <div className="mb-8">
                                <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Select Amount</h3>
                                <div className="grid grid-cols-3 gap-3 mb-4">
                                    {presetAmounts.map((amount) => (
                                        <button
                                            key={amount}
                                            onClick={() => {
                                                setSelectedAmount(amount);
                                                setCustomAmount('');
                                            }}
                                            className={`p-4 rounded-xl border-2 transition-all ${
                                                selectedAmount === amount
                                                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                                                    : 'border-gray-200 dark:border-gray-600 hover:border-primary-300'
                                            }`}
                                        >
                                            <div className="font-bold text-lg">${amount}</div>
                                        </button>
                                    ))}
                                </div>
                                
                                <div className="relative">
                                    <input
                                        type="number"
                                        placeholder="Enter custom amount"
                                        value={customAmount}
                                        onChange={(e) => {
                                            setCustomAmount(e.target.value);
                                            setSelectedAmount(0);
                                        }}
                                        className="w-full p-4 rounded-xl border-2 border-gray-200 dark:border-gray-600 focus:border-primary-500 focus:ring-0 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                    />
                                    <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500">USD</div>
                                </div>
                            </div>

                                    {/* Donate Button */}
                                    <Link
                                        href={route('checkout', {
                                            amount: selectedAmount || customAmount || 0,
                                            type: donationType,
                                            cause: selectedCause
                                        })}
                                        className="w-full bg-gradient-to-r from-primary-600 to-primary-700 text-white font-bold py-4 px-8 rounded-xl hover:from-primary-700 hover:to-primary-800 transition-all duration-300 transform hover:scale-105 shadow-lg text-center block"
                                    >
                                        {donationType === 'monthly' ? 'Start Monthly Donation' : 'Donate Now'} - ${selectedAmount || customAmount || 0}
                                    </Link>
                            
                            <p className="text-xs text-gray-500 mt-4 text-center">
                                Secure payment processing • 100% of your donation goes to programs
                            </p>
                        </div>
                    </div>

                    {/* Impact Calculator */}
                    <div className="lg:col-span-1">
                        <div className="bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl shadow-lg p-8 sticky top-8">
                            <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Your Impact</h3>
                            
                            {currentImpact && (
                                <div className="space-y-6">
                                    <div className="text-center">
                                        <div className="text-4xl font-bold text-primary-600 mb-2">
                                            ${selectedAmount || customAmount || 0}
                                        </div>
                                        <div className="text-gray-600 dark:text-gray-300">
                                            {donationType === 'monthly' ? 'per month' : 'one-time donation'}
                                        </div>
                                    </div>

                                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6">
                                        <div className="text-center mb-4">
                                            <div className="text-3xl mb-2">🍞</div>
                                            <div className="text-2xl font-bold text-green-600">{currentImpact.meals}</div>
                                            <div className="text-sm text-gray-600 dark:text-gray-400">Meals Provided</div>
                                        </div>
                                    </div>

                                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6">
                                        <div className="text-center mb-4">
                                            <div className="text-3xl mb-2">👶</div>
                                            <div className="text-2xl font-bold text-blue-600">{currentImpact.children}</div>
                                            <div className="text-sm text-gray-600 dark:text-gray-400">Children Helped</div>
                                        </div>
                                    </div>

                                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6">
                                        <div className="text-center">
                                            <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">Your donation will:</div>
                                            <div className="font-semibold text-gray-900 dark:text-white">
                                                {currentImpact.description}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Progress Bar */}
                                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6">
                                        <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">Monthly Goal Progress</div>
                                        <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-3 mb-2">
                                            <div 
                                                className="bg-gradient-to-r from-primary-500 to-primary-600 h-3 rounded-full transition-all duration-500"
                                                style={{ width: `${Math.min(((selectedAmount || parseInt(customAmount) || 0) / 10000) * 100, 100)}%` }}
                                            ></div>
                                        </div>
                                        <div className="text-xs text-gray-500">
                                            ${((selectedAmount || parseInt(customAmount) || 0) / 10000 * 100).toFixed(1)}% of monthly goal
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Additional Donation Options */}
                <div className="mt-16">
                    <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">Other Ways to Help</h2>
                    <div className="grid gap-8 md:grid-cols-3">
                        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow duration-300">
                            <div className="text-4xl mb-4">🤝</div>
                            <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Become a Volunteer</h3>
                            <p className="text-gray-600 dark:text-gray-300 mb-6">Join our team and make a direct impact in your community.</p>
                            <Link 
                                href={route('volunteer')} 
                                className="inline-block bg-primary-600 text-white px-6 py-3 rounded-xl hover:bg-primary-700 transition-colors transform hover:scale-105"
                            >
                                Learn More
                            </Link>
                        </div>
                        
                        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow duration-300">
                            <div className="text-4xl mb-4">🏢</div>
                            <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Corporate Partnership</h3>
                            <p className="text-gray-600 dark:text-gray-300 mb-6">Partner with us for large-scale impact and employee engagement.</p>
                            <Link 
                                href={route('contact')} 
                                className="inline-block bg-primary-600 text-white px-6 py-3 rounded-xl hover:bg-primary-700 transition-colors transform hover:scale-105"
                            >
                                Contact Us
                            </Link>
                        </div>
                        
                        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow duration-300">
                            <div className="text-4xl mb-4">📢</div>
                            <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Spread the Word</h3>
                            <p className="text-gray-600 dark:text-gray-300 mb-6">Share our mission with friends and family to amplify our impact.</p>
                            <button 
                                onClick={() => {
                                    if (navigator.share) {
                                        navigator.share({
                                            title: 'Meraj Foundation - Making a Difference',
                                            text: 'Join Meraj Foundation in our mission to fight hunger and create positive change worldwide.',
                                            url: window.location.origin
                                        });
                                    } else {
                                        // Fallback for browsers that don't support Web Share API
                                        const shareText = 'Join Meraj Foundation in our mission to fight hunger and create positive change worldwide.';
                                        const shareUrl = window.location.origin;
                                        const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
                                        const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
                                        
                                        // Create a simple share modal
                                        const shareModal = document.createElement('div');
                                        shareModal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
                                        shareModal.innerHTML = `
                                            <div class="bg-white dark:bg-gray-800 rounded-2xl p-8 max-w-md mx-4">
                                                <h3 class="text-xl font-bold mb-4 text-gray-900 dark:text-white">Share Meraj Foundation</h3>
                                                <p class="text-gray-600 dark:text-gray-300 mb-6">Choose how you'd like to share our mission:</p>
                                                <div class="space-y-3">
                                                    <a href="${twitterUrl}" target="_blank" class="block w-full bg-blue-500 text-white px-4 py-3 rounded-xl hover:bg-blue-600 transition-colors text-center">
                                                        Share on Twitter
                                                    </a>
                                                    <a href="${facebookUrl}" target="_blank" class="block w-full bg-blue-600 text-white px-4 py-3 rounded-xl hover:bg-blue-700 transition-colors text-center">
                                                        Share on Facebook
                                                    </a>
                                                    <button onclick="navigator.clipboard.writeText('${shareText} ${shareUrl}')" class="block w-full bg-gray-500 text-white px-4 py-3 rounded-xl hover:bg-gray-600 transition-colors">
                                                        Copy Link
                                                    </button>
                                                </div>
                                                <button onclick="this.closest('.fixed').remove()" class="mt-4 w-full bg-primary-600 text-white px-4 py-2 rounded-xl hover:bg-primary-700 transition-colors">
                                                    Close
                                                </button>
                                            </div>
                                        `;
                                        document.body.appendChild(shareModal);
                                    }
                                }}
                                className="inline-block bg-primary-600 text-white px-6 py-3 rounded-xl hover:bg-primary-700 transition-colors transform hover:scale-105"
                            >
                                Share Now
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </PublicLayout>
    );
}


