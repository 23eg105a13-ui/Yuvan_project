import React from 'react';
import { Calendar, Users, BarChart3, Clock, ShieldCheck, Zap } from 'lucide-react';

const Features = () => {
    const features = [
        {
            title: 'AI Scheduling',
            description: 'Intelligent booking that predicts wait times with 98% accuracy using our proprietary ML models.',
            icon: <Calendar className="w-6 h-6" />,
            color: 'indigo'
        },
        {
            title: 'Precision Tracking',
            description: 'Hyper-accurate live monitoring. Give your customers the freedom to wait where they want.',
            icon: <Clock className="w-6 h-6" />,
            color: 'cyan'
        },
        {
            title: 'Unified Control',
            description: 'Scale from a single desk to massive multi-department centers with seamless sync.',
            icon: <Users className="w-6 h-6" />,
            color: 'purple'
        },
        {
            title: 'Edge Analytics',
            description: 'Deep-dive into operational bottlenecks. Turn data into actionable staff efficiency.',
            icon: <BarChart3 className="w-6 h-6" />,
            color: 'emerald'
        },
        {
            title: 'Fortified Security',
            description: 'Bank-grade encryption and JWT-based identity management for peace of mind.',
            icon: <ShieldCheck className="w-6 h-6" />,
            color: 'blue'
        },
        {
            title: 'Real-time Pulse',
            description: 'Zero-latency WebSocket architecture keeps every screen in perfect synchronization.',
            icon: <Zap className="w-6 h-6" />,
            color: 'amber'
        },
    ];

    return (
        <section id="features" className="py-32 bg-white relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-24 max-w-3xl mx-auto">
                    <h2 className="text-sm font-black uppercase tracking-[0.3em] text-indigo-600 mb-4">
                        Core Capabilities
                    </h2>
                    <p className="text-5xl md:text-6xl font-black text-slate-900 tracking-tight leading-tight">
                        Engineered for <span className="text-indigo-600 italic">Excellence</span>
                    </p>
                    <p className="mt-6 text-xl text-slate-500 font-medium">
                        Powerful infrastructure designed to streamline flows and maximize satisfaction.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="group relative p-10 rounded-[2.5rem] bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-[0_48px_100px_-24px_rgba(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-2 overflow-hidden"
                        >
                            <div className={`mb-8 w-16 h-16 rounded-2xl bg-${feature.color}-50 flex items-center justify-center text-${feature.color}-600 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500 shadow-sm border border-${feature.color}-100/50`}>
                                {feature.icon}
                            </div>
                            <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight group-hover:text-indigo-600 transition-colors">
                                {feature.title}
                            </h3>
                            <p className="text-slate-500 font-medium leading-relaxed">
                                {feature.description}
                            </p>
                            
                            {/* Decorative Corner Element */}
                            <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-10 transition-opacity">
                                <Zap className="w-24 h-24 -mr-12 -mt-12 text-indigo-600 rotate-12" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
