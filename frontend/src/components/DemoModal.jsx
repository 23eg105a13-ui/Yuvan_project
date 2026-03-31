import React, { useEffect } from 'react';
import { X, Play, Clock, Users, BarChart3, Zap } from 'lucide-react';

const steps = [
    {
        icon: <Users className="w-5 h-5" />,
        title: 'Customer Joins Queue',
        desc: 'Scan a QR code or open the link — instantly added to the queue with a live position tracker.',
        color: 'indigo',
    },
    {
        icon: <Clock className="w-5 h-5" />,
        title: 'Real-time Updates',
        desc: 'AI predicts wait time and sends SMS/push notifications as the customer moves up the queue.',
        color: 'cyan',
    },
    {
        icon: <BarChart3 className="w-5 h-5" />,
        title: 'Staff Dashboard',
        desc: 'Staff see the full queue, call the next customer in one click, and manage flow effortlessly.',
        color: 'purple',
    },
    {
        icon: <Zap className="w-5 h-5" />,
        title: 'Analytics & Insights',
        desc: 'Post-session analytics reveal bottlenecks, peak hours, and satisfaction scores automatically.',
        color: 'emerald',
    },
];

const colorMap = {
    indigo: 'bg-indigo-50 text-indigo-600 border-indigo-100',
    cyan: 'bg-cyan-50 text-cyan-600 border-cyan-100',
    purple: 'bg-purple-50 text-purple-600 border-purple-100',
    emerald: 'bg-emerald-50 text-emerald-600 border-emerald-100',
};

const DemoModal = ({ open, onClose, onStart }) => {
    useEffect(() => {
        if (open) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [open]);

    if (!open) return null;

    return (
        <div
            className="fixed inset-0 z-[200] flex items-center justify-center p-4"
            onClick={onClose}
        >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-sm" />

            {/* Modal */}
            <div
                className="relative w-full max-w-3xl bg-white rounded-[2.5rem] shadow-[0_64px_128px_-24px_rgba(0,0,0,0.3)] overflow-hidden animate-in fade-in zoom-in duration-300"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="relative bg-gradient-to-br from-indigo-600 to-indigo-800 p-10 overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
                    <div className="absolute bottom-0 left-0 w-40 h-40 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

                    <button
                        onClick={onClose}
                        className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-all active:scale-90"
                    >
                        <X className="w-5 h-5" />
                    </button>

                    <div className="relative">
                        <div className="inline-flex items-center gap-2 bg-white/20 text-white text-xs font-black uppercase tracking-[0.2em] px-4 py-2 rounded-full mb-4">
                            <Play className="w-3 h-3 fill-current" />
                            Product Demo
                        </div>
                        <h2 className="text-4xl font-black text-white tracking-tight leading-tight">
                            See Queuify <span className="text-indigo-200">in Action</span>
                        </h2>
                        <p className="mt-3 text-indigo-200 font-medium text-lg">
                            A complete walkthrough of how Queuify transforms the waiting experience.
                        </p>
                    </div>
                </div>

                {/* Content */}
                <div className="p-10">
                    <p className="text-slate-500 font-medium mb-8 text-center">
                        Here's how the end-to-end queue management flow works:
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        {steps.map((step, i) => (
                            <div
                                key={i}
                                className="flex gap-4 p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-md transition-all duration-300"
                            >
                                <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center border ${colorMap[step.color]}`}>
                                    {step.icon}
                                </div>
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Step {i + 1}</span>
                                    </div>
                                    <h4 className="font-black text-slate-900 mb-1">{step.title}</h4>
                                    <p className="text-sm text-slate-500 font-medium leading-relaxed">{step.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 flex flex-col sm:flex-row gap-4">
                        <button
                            onClick={onStart}
                            className="flex-1 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-black text-sm uppercase tracking-widest rounded-2xl transition-all active:scale-95 shadow-lg shadow-indigo-500/20"
                        >
                            Get Started Free
                        </button>
                        <button
                            onClick={onClose}
                            className="flex-1 py-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-black text-sm uppercase tracking-widest rounded-2xl transition-all active:scale-95"
                        >
                            Close
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DemoModal;
