import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';
import PublicLayout from '../Layouts/PublicLayout';

export default function Home() {
    const [selectedAmount, setSelectedAmount] = useState(0);
    const [customAmount, setCustomAmount] = useState('');
    const [donationType, setDonationType] = useState('one-time');

    const presetAmounts = [25, 50, 100, 250, 500];
    
    const impactExamples = {
        25: { meals: 5, children: 1, description: 'Feed 5 children for a day' },
        50: { meals: 10, children: 2, description: 'Provide school supplies for 2 children' },
        100: { meals: 20, children: 4, description: 'Support a family for a week' },
        250: { meals: 50, children: 10, description: 'Fund a community garden project' },
        500: { meals: 100, children: 20, description: 'Support emergency relief efforts' }
    };

    const getImpact = (amount) => {
        if (amount <= 25) return impactExamples[25];
        if (amount <= 50) return impactExamples[50];
        if (amount <= 100) return impactExamples[100];
        if (amount <= 250) return impactExamples[250];
        return impactExamples[500];
    };

    const currentImpact = getImpact(selectedAmount || parseInt(customAmount) || 0);

    return (
        <PublicLayout>
            <Head title="Home" />
            <section className="relative isolate overflow-hidden bg-gradient-to-br from-primary-50 via-white to-primary-100 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZWYyZjIiIGZpbGwtb3BhY2l0eT0iMC40Ij48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSI0Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-20"></div>
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
                    <div className="max-w-3xl">
                        <div className="animate-fade-in">
                            <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight bg-gradient-to-r from-primary-600 via-primary-700 to-primary-800 bg-clip-text text-transparent">
                                Building Hope.<br />
                                <span className="text-gray-900 dark:text-white">Creating Change.</span>
                            </h1>
                            <p className="mt-8 text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
                                Meraj Foundation is a new NGO dedicated to transforming lives through education, healthcare, and community development. Join us as we start our journey to make a real difference.
                            </p>
                            <div className="mt-10 flex flex-col sm:flex-row gap-4">
                                <Link href={route('donate')} className="group inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-primary-600 to-primary-700 px-8 py-4 text-lg font-semibold text-white shadow-lg hover:from-primary-700 hover:to-primary-800 transition-all duration-300 transform hover:scale-105">
                                    <span>Donate Now</span>
                                    <svg className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                    </svg>
                                </Link>
                                <Link href={route('volunteer')} className="inline-flex items-center justify-center rounded-xl border-2 border-primary-200 bg-white/50 backdrop-blur-sm px-8 py-4 text-lg font-semibold text-primary-700 hover:border-primary-300 hover:bg-primary-50 transition-all duration-300">
                                    Become a Volunteer
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">Our Focus Areas</h2>
                    <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">We work across multiple sectors to create comprehensive impact in communities worldwide.</p>
                </div>
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {[
                        { title: 'Education Access', desc: 'Scholarships, school kits, digital literacy programs that transform lives.', icon: '📚' },
                        { title: 'Health & Nutrition', desc: 'Medical camps, maternal care, and feeding programs for healthier communities.', icon: '🏥' },
                        { title: 'Emergency Relief', desc: 'Rapid response to disasters and crises with essential supplies and support.', icon: '🚨' },
                        { title: 'Livelihoods', desc: 'Skills training, micro-grants, and entrepreneurship support for economic empowerment.', icon: '💼' },
                        { title: 'Water & Sanitation', desc: 'Clean water access and hygiene awareness programs for better health.', icon: '💧' },
                        { title: 'Child Protection', desc: 'Safe spaces, safeguarding training, and advocacy for children\'s rights.', icon: '🛡️' },
                    ].map((c, index) => (
                        <div key={c.title} className="group animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                            <div className="relative rounded-2xl border border-gray-200 dark:border-gray-800 p-8 bg-white dark:bg-gray-900 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                                <div className="text-4xl mb-4">{c.icon}</div>
                                <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white group-hover:text-primary-600 transition-colors">{c.title}</h3>
                                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{c.desc}</p>
                                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="relative bg-gradient-to-r from-primary-600 via-primary-700 to-primary-800 text-white overflow-hidden">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IndoaXRlIiBmaWxsLW9wYWNpdHk9IjAuMSI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-30"></div>
                <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold mb-4">Join Our Mission</h2>
                        <p className="text-xl opacity-90 max-w-3xl mx-auto">Every great change starts with a single step. Be part of our journey to create lasting impact in communities that need it most.</p>
                    </div>
                    <div className="grid gap-8 md:grid-cols-3 text-center">
                        {[
                            { 
                                icon: '🌟', 
                                title: 'Start Your Journey', 
                                description: 'Join us as we begin our mission to transform lives and build stronger communities together.',
                                action: 'Learn More'
                            },
                            { 
                                icon: '🤝', 
                                title: 'Be the Change', 
                                description: 'Your support, whether through volunteering or donations, directly impacts real people in need.',
                                action: 'Get Involved'
                            },
                            { 
                                icon: '💝', 
                                title: 'Make a Difference', 
                                description: 'Every contribution matters. Together, we can create a brighter future for those who need it most.',
                                action: 'Donate Now'
                            },
                        ].map((item, index) => (
                            <div key={item.title} className="animate-fade-in" style={{ animationDelay: `${index * 0.2}s` }}>
                                <div className="text-6xl mb-6">{item.icon}</div>
                                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                                <p className="text-lg opacity-90 mb-6 leading-relaxed">{item.description}</p>
                                <div className="inline-block">
                                    <div className="text-sm font-semibold uppercase tracking-wider opacity-75 border-b-2 border-white/30 pb-1">
                                        {item.action}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Global Food Relief Section */}
            <section className="bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">Global Food Relief Mission</h2>
                        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">Working together to fight hunger and malnutrition worldwide through sustainable food programs and community partnerships.</p>
                    </div>
                    
                    <div className="grid gap-8 lg:grid-cols-2 mb-16">
                        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg">
                            <div className="flex items-center mb-6">
                                <div className="text-4xl mr-4">🌍</div>
                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Our Global Reach</h3>
                            </div>
                            <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                                We are building partnerships with local communities, schools, and organizations around the world to create sustainable food security programs that address hunger at its root causes.
                            </p>
                            <div className="grid grid-cols-2 gap-4 text-center">
                                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                                    <div className="text-2xl font-bold text-green-600">Starting</div>
                                    <div className="text-sm text-gray-600 dark:text-gray-400">Our Journey</div>
                                </div>
                                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                                    <div className="text-2xl font-bold text-blue-600">Global</div>
                                    <div className="text-sm text-gray-600 dark:text-gray-400">Vision</div>
                                </div>
                            </div>
                        </div>
                        
                        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg">
                            <div className="flex items-center mb-6">
                                <div className="text-4xl mr-4">🤝</div>
                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Community Partnerships</h3>
                            </div>
                            <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                                We believe in working hand-in-hand with local communities to develop culturally appropriate and sustainable solutions to food insecurity and malnutrition.
                            </p>
                            <div className="space-y-3">
                                <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                                    <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                                    School feeding programs
                                </div>
                                <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                                    Community gardens and agriculture
                                </div>
                                <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                                    <span className="w-2 h-2 bg-purple-500 rounded-full mr-3"></span>
                                    Nutrition education and training
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Our Focus Areas */}
                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg">
                        <h3 className="text-2xl font-bold mb-6 text-center text-gray-900 dark:text-white">Our Focus Areas</h3>
                        <div className="grid gap-6 md:grid-cols-3">
                            {[
                                {
                                    title: "Child Nutrition",
                                    description: "Ensuring children have access to nutritious meals and proper nutrition education for healthy development.",
                                    image: "👶",
                                    color: "green"
                                },
                                {
                                    title: "Emergency Food Aid", 
                                    description: "Providing immediate food assistance during natural disasters, conflicts, and humanitarian crises.",
                                    image: "🚨",
                                    color: "red"
                                },
                                {
                                    title: "Sustainable Agriculture",
                                    description: "Supporting local farmers and communities to develop sustainable food production systems.",
                                    image: "🌱",
                                    color: "blue"
                                }
                            ].map((focus, index) => (
                                <div key={index} className={`p-6 rounded-xl border-2 border-${focus.color}-200 bg-${focus.color}-50 dark:bg-${focus.color}-900/10 dark:border-${focus.color}-800`}>
                                    <div className="flex items-center justify-between mb-3">
                                        <div className="text-3xl">{focus.image}</div>
                                    </div>
                                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">{focus.title}</h4>
                                    <p className="text-sm text-gray-600 dark:text-gray-300">{focus.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-gray-50 dark:bg-gray-900 py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">Why We Exist</h2>
                        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">Our foundation was born from a simple belief: every person deserves dignity, opportunity, and hope. Here's what drives us forward.</p>
                    </div>
                    <div className="grid gap-8 md:grid-cols-3">
                        {[
                            { 
                                icon: '💡', 
                                title: 'Our Vision', 
                                content: 'A world where every community has access to education, healthcare, and opportunities to thrive, regardless of their circumstances.',
                                highlight: 'Building Tomorrow'
                            },
                            { 
                                icon: '🎯', 
                                title: 'Our Mission', 
                                content: 'To empower underserved communities through sustainable programs that create lasting change and break cycles of poverty.',
                                highlight: 'Creating Impact'
                            },
                            { 
                                icon: '❤️', 
                                title: 'Our Values', 
                                content: 'We believe in transparency, accountability, and the power of community. Every action we take is guided by compassion and integrity.',
                                highlight: 'Leading with Heart'
                            },
                        ].map((item, index) => (
                            <div key={index} className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 group">
                                <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
                                <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white group-hover:text-primary-600 transition-colors">{item.title}</h3>
                                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">{item.content}</p>
                                <div className="inline-block">
                                    <div className="text-sm font-semibold text-primary-600 uppercase tracking-wider border-b-2 border-primary-200 dark:border-primary-800 pb-1">
                                        {item.highlight}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Donation Section */}
            <section className="bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">Make a Difference Today</h2>
                        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">Your donation directly impacts lives around the world. Choose how you want to help and see the real difference your contribution makes.</p>
                    </div>
                    
                    <div className="grid gap-8 lg:grid-cols-3">
                        {/* Donation Form */}
                        <div className="lg:col-span-2">
                            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8">
                                <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Choose Your Impact</h3>
                                
                                {/* Donation Type */}
                                <div className="mb-8">
                                    <h4 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Donation Type</h4>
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

                                {/* Amount Selection */}
                                <div className="mb-8">
                                    <h4 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Select Amount</h4>
                                    <div className="grid grid-cols-5 gap-3 mb-4">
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
                                        cause: 'general'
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
                                <h4 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Your Impact</h4>
                                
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
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Quick Donation Options */}
                    <div className="mt-16">
                        <h3 className="text-2xl font-bold text-center mb-8 text-gray-900 dark:text-white">Quick Donation Options</h3>
                        <div className="grid gap-6 md:grid-cols-3">
                            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow duration-300">
                                <div className="text-3xl mb-4">🤝</div>
                                <h4 className="text-lg font-bold mb-3 text-gray-900 dark:text-white">Volunteer</h4>
                                <p className="text-gray-600 dark:text-gray-300 mb-4">Join our team and make a direct impact</p>
                                <Link 
                                    href={route('volunteer')} 
                                    className="inline-block bg-primary-600 text-white px-4 py-2 rounded-xl hover:bg-primary-700 transition-colors"
                                >
                                    Learn More
                                </Link>
                            </div>
                            
                            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow duration-300">
                                <div className="text-3xl mb-4">🏢</div>
                                <h4 className="text-lg font-bold mb-3 text-gray-900 dark:text-white">Partnership</h4>
                                <p className="text-gray-600 dark:text-gray-300 mb-4">Partner with us for large-scale impact</p>
                                <Link 
                                    href={route('contact')} 
                                    className="inline-block bg-primary-600 text-white px-4 py-2 rounded-xl hover:bg-primary-700 transition-colors"
                                >
                                    Contact Us
                                </Link>
                            </div>
                            
                            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow duration-300">
                                <div className="text-3xl mb-4">📢</div>
                                <h4 className="text-lg font-bold mb-3 text-gray-900 dark:text-white">Share</h4>
                                <p className="text-gray-600 dark:text-gray-300 mb-4">Spread our mission with others</p>
                                <button 
                                    onClick={() => {
                                        if (navigator.share) {
                                            navigator.share({
                                                title: 'Meraj Foundation - Making a Difference',
                                                text: 'Join Meraj Foundation in our mission to fight hunger and create positive change worldwide.',
                                                url: window.location.origin
                                            });
                                        } else {
                                            navigator.clipboard.writeText('Join Meraj Foundation in our mission to fight hunger and create positive change worldwide. ' + window.location.origin);
                                            alert('Link copied to clipboard!');
                                        }
                                    }}
                                    className="inline-block bg-primary-600 text-white px-4 py-2 rounded-xl hover:bg-primary-700 transition-colors"
                                >
                                    Share Now
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}


