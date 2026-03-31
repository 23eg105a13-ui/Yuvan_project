import React, { useState } from 'react';
import { CheckCircle2, Zap, Building2, Star } from 'lucide-react';

const plans = [
    {
        name: 'Starter',
        icon: <Zap className="w-6 h-6" />,
        price: { monthly: 0, annual: 0 },
        description: 'Perfect for small businesses just getting started.',
        color: 'slate',
        features: [
            'Up to 50 customers/day',
            '1 branch location',
            'Real-time queue display',
            'Basic analytics',
            'Email support',
        ],
        cta: 'Get Started Free',
        highlight: false,
    },
    {
        name: 'Pro',
        icon: <Star className="w-6 h-6" />,
        price: { monthly: 29, annual: 23 },
        description: 'For growing businesses that need more power.',
        color: 'indigo',
        features: [
            'Unlimited customers/day',
            'Up to 5 branch locations',
            'AI-powered scheduling',
            'Advanced analytics & reports',
            'SMS & email notifications',
            'Priority support',
        ],
        cta: 'Start Pro Trial',
        highlight: true,
    },
    {
        name: 'Enterprise',
        icon: <Building2 className="w-6 h-6" />,
        price: { monthly: 99, annual: 79 },
        description: 'Full-scale solution for large organizations.',
        color: 'purple',
        features: [
            'Unlimited everything',
            'Unlimited branch locations',
            'Custom AI models',
            'Dedicated analytics dashboard',
            'Custom integrations & API',
            'Dedicated account manager',
            'SLA guarantee',
        ],
        cta: 'Contact Sales',
        highlight: false,
    },
];

const Pricing = ({ onStart }) => {
    const [annual, setAnnual] = useState(false);

    return (
        <section id="pricing" className="py-32 bg-slate-50 relative overflow-hidden">
            {/* Background Orbs */}
            <div className="absolute top-0 right-0 w-[40%] h-[40%] bg-indigo-200/30 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[30%] h-[30%] bg-purple-200/20 blur-[100px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                {/* Header */}
                <div className="text-center mb-16 max-w-3xl mx-auto">
                    <h2 className="text-sm font-black uppercase tracking-[0.3em] text-indigo-600 mb-4">
                        Pricing
                    </h2>
                    <p className="text-5xl md:text-6xl font-black text-slate-900 tracking-tight leading-tight">
                        Simple, <span className="text-indigo-600 italic">Transparent</span> Pricing
                    </p>
                    <p className="mt-6 text-xl text-slate-500 font-medium">
                        No hidden fees. No surprises. Scale as you grow.
                    </p>

                    {/* Toggle */}
                    <div className="mt-10 inline-flex items-center gap-4 bg-white border border-slate-200 rounded-full p-1.5 shadow-sm">
                        <button
                            onClick={() => setAnnual(false)}
                            className={`px-6 py-2 rounded-full font-bold text-sm transition-all duration-300 ${!annual ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:text-slate-800'}`}
                        >
                            Monthly
                        </button>
                        <button
                            onClick={() => setAnnual(true)}
                            className={`px-6 py-2 rounded-full font-bold text-sm transition-all duration-300 ${annual ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:text-slate-800'}`}
                        >
                            Annual
                            <span className="ml-2 text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-black">Save 20%</span>
                        </button>
                    </div>
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
                    {plans.map((plan, i) => (
                        <div
                            key={i}
                            className={`relative flex flex-col rounded-[2.5rem] p-10 border transition-all duration-500 hover:-translate-y-2 ${
                                plan.highlight
                                    ? 'bg-indigo-600 border-indigo-500 shadow-[0_48px_100px_-24px_rgba(99,102,241,0.5)] text-white'
                                    : 'bg-white border-slate-200 hover:shadow-[0_48px_100px_-24px_rgba(0,0,0,0.08)]'
                            }`}
                        >
                            {plan.highlight && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-400 to-orange-400 text-white text-xs font-black uppercase tracking-widest px-6 py-2 rounded-full shadow-lg">
                                    Most Popular
                                </div>
                            )}

                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${plan.highlight ? 'bg-white/20 text-white' : 'bg-indigo-50 text-indigo-600'}`}>
                                {plan.icon}
                            </div>

                            <h3 className={`text-2xl font-black tracking-tight mb-2 ${plan.highlight ? 'text-white' : 'text-slate-900'}`}>
                                {plan.name}
                            </h3>
                            <p className={`text-sm font-medium mb-8 ${plan.highlight ? 'text-indigo-200' : 'text-slate-500'}`}>
                                {plan.description}
                            </p>

                            <div className="mb-8">
                                <span className={`text-6xl font-black tracking-tight ${plan.highlight ? 'text-white' : 'text-slate-900'}`}>
                                    {plan.price.monthly === 0 ? 'Free' : `$${annual ? plan.price.annual : plan.price.monthly}`}
                                </span>
                                {plan.price.monthly !== 0 && (
                                    <span className={`text-sm font-bold ml-2 ${plan.highlight ? 'text-indigo-200' : 'text-slate-400'}`}>
                                        / mo
                                    </span>
                                )}
                            </div>

                            <ul className="flex-1 space-y-4 mb-10">
                                {plan.features.map((f, j) => (
                                    <li key={j} className="flex items-start gap-3">
                                        <CheckCircle2 className={`w-5 h-5 mt-0.5 flex-shrink-0 ${plan.highlight ? 'text-indigo-200' : 'text-indigo-500'}`} />
                                        <span className={`text-sm font-medium ${plan.highlight ? 'text-indigo-100' : 'text-slate-600'}`}>{f}</span>
                                    </li>
                                ))}
                            </ul>

                            <button
                                onClick={onStart}
                                className={`w-full py-4 rounded-2xl font-black text-sm uppercase tracking-widest transition-all duration-300 active:scale-95 ${
                                    plan.highlight
                                        ? 'bg-white text-indigo-600 hover:bg-indigo-50 shadow-xl'
                                        : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-500/20'
                                }`}
                            >
                                {plan.cta}
                            </button>
                        </div>
                    ))}
                </div>

                {/* Bottom Note */}
                <p className="text-center text-slate-400 text-sm font-medium mt-12">
                    All plans include a 14-day free trial. No credit card required.
                </p>
            </div>
        </section>
    );
};

export default Pricing;
