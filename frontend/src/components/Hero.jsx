import React from 'react';
import { ArrowRight, Play, CheckCircle2, Sparkles } from 'lucide-react';

const Hero = ({ onStart, onShowDemo }) => {
    return (
        <div className="relative pt-32 pb-24 overflow-hidden bg-slate-50">
            {/* Background Orbs */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 overflow-hidden">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-200/40 blur-[120px] rounded-full animate-float"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-200/30 blur-[100px] rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
                    {/* Left Content */}
                    <div className="sm:text-center lg:text-left lg:col-span-7">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 mb-8 animate-in fade-in slide-in-from-top-4 duration-1000">
                            <Sparkles className="w-4 h-4 text-indigo-600" />
                            <span className="text-xs font-black uppercase tracking-[0.2em] text-indigo-600">
                                The Future of Waiting
                            </span>
                        </div>
                        
                        <h1 className="animate-in fade-in slide-in-from-left-8 duration-1000 delay-200">
                            <span className="block text-6xl md:text-7xl xl:text-8xl font-black text-slate-900 tracking-tight leading-[0.9]">
                                Smart View <br />
                                <span className="text-indigo-600">Real-time</span> Queues
                            </span>
                        </h1>
                        
                        <p className="mt-8 text-lg md:text-xl text-slate-500 max-w-2xl sm:mx-auto lg:mx-0 leading-relaxed animate-in fade-in slide-in-from-left-8 duration-1000 delay-400">
                            Transform your business flow with AI-powered queue management. 
                            Eliminate physical lines and delight your customers with precision tracking and instant notifications.
                        </p>
                        
                        <div className="mt-10 flex flex-col sm:flex-row gap-5 justify-center lg:justify-start animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-600">
                            <button
                                onClick={onStart}
                                className="premium-btn-primary group !px-10 !py-5 shadow-2xl shadow-indigo-500/40"
                            >
                                <span className="text-lg uppercase tracking-widest font-black">Get Started</span>
                                <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                            </button>
                            
                            <button onClick={onShowDemo} className="premium-btn-secondary !px-10 !py-5 group">
                                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-indigo-50 transition-colors">
                                    <Play className="w-4 h-4 text-slate-900 group-hover:text-indigo-600 fill-current ml-0.5" />
                                </div>
                                <span className="text-lg uppercase tracking-widest font-black">Watch Demo</span>
                            </button>
                        </div>

                        <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 justify-center lg:justify-start opacity-60 animate-in fade-in duration-1000 delay-800">
                            <div className="flex items-center gap-2 font-bold text-slate-500 text-sm italic">
                                <CheckCircle2 className="w-5 h-5 text-indigo-500" />
                                Instant Deployment
                            </div>
                            <div className="flex items-center gap-2 font-bold text-slate-500 text-sm italic">
                                <CheckCircle2 className="w-5 h-5 text-indigo-500" />
                                No Hardware Needed
                            </div>
                        </div>
                    </div>

                    {/* Right Illustration */}
                    <div className="mt-16 lg:mt-0 lg:col-span-5 relative animate-in fade-in zoom-in duration-1000 delay-500">
                        <div className="relative group p-4 sm:p-8">
                            {/* Decorative Elements */}
                            <div className="absolute -top-4 -right-4 w-24 h-24 bg-indigo-500/10 blur-2xl rounded-full group-hover:bg-indigo-500/20 transition-all duration-500"></div>
                            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-cyan-500/10 blur-2xl rounded-full group-hover:bg-cyan-500/20 transition-all duration-500"></div>
                            
                            {/* Main Mockup Card */}
                            <div className="relative rounded-[3rem] overflow-hidden shadow-[0_48px_100px_-24px_rgba(0,0,0,0.15)] border-8 border-white/50 bg-white rotate-2 group-hover:rotate-0 transition-transform duration-700 aspect-[4/5] sm:aspect-square">
                                <img 
                                    src="/mockup.png" 
                                    alt="Queuify Dashboard Mockup" 
                                    className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-700"
                                />
                                
                                {/* Overlay Floating elements */}
                                <div className="absolute top-8 left-8 glass-card !p-4 !rounded-2xl border-white/40 shadow-xl animate-float">
                                     <div className="flex items-center gap-3">
                                         <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
                                         <span className="text-xs font-black text-slate-900 uppercase">Live Queue Active</span>
                                     </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;
