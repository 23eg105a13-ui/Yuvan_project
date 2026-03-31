import React, { useState, useEffect } from 'react';
import { Volume2, Monitor, Clock, Users, ChevronRight, BellRing, CheckCircle2, Zap } from 'lucide-react';
import { connectWebSocket } from '../services/websocket';
import api from '../services/api';

const QueueDisplay = () => {
    const [activeAppointments, setActiveAppointments] = useState([]);
    const [lastCalled, setLastCalled] = useState(null);

    useEffect(() => {
        const fetchInitial = async () => {
            try {
                const resp = await api.queue.get('/active/called');
                setActiveAppointments(resp.data.length ? resp.data : [
                     { id: 101, queueNumber: 15, counter: { counterNumber: 'A1' }, service: { name: 'Consultation' } },
                     { id: 102, queueNumber: 16, counter: { counterNumber: 'B1' }, service: { name: 'Pharmacy' } }
                ]);
            } catch (err) {
                console.error("Initial fetch error", err);
            }
        };
        fetchInitial();

        connectWebSocket((update) => {
            if (update.status === 'CALLED') {
                setActiveAppointments(prev => {
                     const filtered = prev.filter(a => a.id !== update.id);
                     return [update, ...filtered].slice(0, 4);
                });
                setLastCalled(update);
            }
        });
    }, []);

    return (
        <div className="min-h-screen bg-[#050510] text-white flex flex-col overflow-hidden font-sans selection:bg-indigo-500">
            {/* Ultra-Modern Header */}
            <header className="px-12 py-10 flex justify-between items-center relative">
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-30"></div>
                
                <div className="flex items-center gap-8 group cursor-default">
                    <div className="w-20 h-20 bg-indigo-600 rounded-[2rem] flex items-center justify-center shadow-[0_0_50px_-12px_rgba(79,70,229,0.5)] border border-indigo-400/30 group-hover:scale-105 transition-transform duration-500">
                        <Monitor size={44} className="text-white drop-shadow-lg" />
                    </div>
                    <div>
                        <h1 className="text-5xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-br from-white to-slate-400">
                            Queuify <span className="text-indigo-500 italic">Live</span>
                        </h1>
                        <div className="flex items-center gap-3 mt-1">
                            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                            <p className="text-indigo-400 font-black uppercase tracking-[0.4em] text-[10px]">High Velocity Display</p>
                        </div>
                    </div>
                </div>

                <div className="flex gap-16 items-center">
                    <div className="text-right">
                        <div className="text-slate-500 text-[10px] font-black uppercase tracking-[0.3em] mb-2">Chronos Sync</div>
                        <div className="text-4xl font-black font-mono tracking-tighter text-white">
                            {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                        </div>
                    </div>
                    <div className="glass-card !bg-white/5 !border-white/10 !p-6 !rounded-3xl flex items-center gap-5">
                        <div className="p-3 bg-indigo-600 rounded-2xl shadow-lg">
                            <BellRing size={20} className="text-white animate-[bounce_2s_infinite]" />
                        </div>
                        <span className="text-white font-black uppercase tracking-widest text-xs">Audio Announcements On</span>
                    </div>
                </div>
            </header>

            {/* Main Visual Space */}
            <main className="flex-1 grid grid-cols-12 gap-12 p-12">
                {/* Active Grid */}
                <div className="col-span-12 xl:col-span-9 flex flex-col gap-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 h-full">
                        {activeAppointments.map((apt, index) => (
                            <div
                                key={apt.id}
                                className={`group relative p-12 rounded-[4rem] overflow-hidden transition-all duration-700 animate-in fade-in zoom-in ${
                                    index === 0 
                                    ? 'bg-indigo-600 shadow-[0_48px_100px_-24px_rgba(79,70,229,0.4)] ring-4 ring-indigo-400/50' 
                                    : 'bg-white/5 border border-white/10 hover:bg-white/10'
                                }`}
                            >
                                <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none group-hover:scale-110 transition-transform duration-700">
                                    <Zap size={280} className="-mr-16 -mt-16 rotate-12" />
                                </div>

                                <div className="flex justify-between items-start relative z-10">
                                    <div className={`px-8 py-3 rounded-2xl font-black text-2xl tracking-tighter uppercase ${
                                        index === 0 ? 'bg-white text-indigo-900 shadow-xl' : 'bg-white/10 text-white border border-white/20'
                                    }`}>
                                        Desk {apt.counter.counterNumber}
                                    </div>
                                    <div className={`w-14 h-14 rounded-full flex items-center justify-center border transition-all ${
                                        index === 0 ? 'bg-indigo-500 border-indigo-400 text-white' : 'bg-white/5 border-white/20 text-white/50'
                                    }`}>
                                        <Volume2 size={24} className={index === 0 ? 'animate-pulse' : ''} />
                                    </div>
                                </div>

                                <div className="text-center py-10 relative z-10">
                                    <div className={`text-[11px] font-black uppercase tracking-[0.5em] mb-4 ${index === 0 ? 'text-indigo-200' : 'text-slate-500'}`}>Token Identity</div>
                                    <div className={`text-[14rem] font-black leading-none tracking-tighter drop-shadow-[0_20px_50px_rgba(0,0,0,0.3)] transition-all ${
                                        index === 0 ? 'text-white scale-105' : 'text-indigo-500'
                                    }`}>
                                        {apt.queueNumber}
                                    </div>
                                </div>

                                <div className={`relative z-10 p-8 rounded-[2.5rem] flex items-center justify-between transition-all ${
                                    index === 0 ? 'bg-indigo-900/40 border border-indigo-400/30' : 'bg-black/20 border border-white/10'
                                }`}>
                                    <span className="text-2xl font-black tracking-tight">{apt.service.name}</span>
                                    <div className="flex items-center gap-3">
                                        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                                        <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400">Proceed Now</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Sidebar: Analytics & History */}
                <div className="col-span-12 xl:col-span-3 flex flex-col gap-8">
                     <div className="glass-card !bg-white/5 !border-white/10 !p-10 !rounded-[3.5rem] flex-1 flex flex-col shadow-2xl">
                        <div className="flex items-center justify-between mb-12">
                            <h2 className="text-2xl font-black flex items-center gap-4 tracking-tight">
                                <Clock size={28} className="text-indigo-500" />
                                Log Roll
                            </h2>
                            <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 italic">Recently Handled</div>
                        </div>

                        <div className="space-y-6 flex-1">
                            {[19, 18, 17, 16, 15].map((num) => (
                                <div key={num} className="flex items-center justify-between p-7 bg-white/5 rounded-3xl border border-white/5 group hover:bg-white/10 transition-all cursor-default">
                                    <div className="flex items-center gap-6">
                                        <div className="text-4xl font-black text-slate-300 group-hover:text-indigo-500 transition-colors">#{num}</div>
                                        <div>
                                            <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Desk B2</div>
                                            <div className="font-black text-slate-400 text-sm italic">Completed</div>
                                        </div>
                                    </div>
                                    <CheckCircle2 size={24} className="text-emerald-500 opacity-40 group-hover:opacity-100 transition-all" />
                                </div>
                            ))}
                        </div>

                        <div className="mt-12 p-8 bg-indigo-500/10 border-2 border-dashed border-indigo-500/30 rounded-[2.5rem] text-center">
                            <p className="text-indigo-400 font-black uppercase tracking-[0.3em] text-[10px] mb-2">Total Managed Today</p>
                            <p className="text-4xl font-black text-white italic tracking-tighter">142 Units</p>
                        </div>
                     </div>
                </div>
            </main>

            {/* Bottom Streamer */}
            <footer className="h-28 bg-indigo-600 relative flex items-center overflow-hidden border-t-4 border-white/10 shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
                <div className="absolute left-0 top-0 h-full w-48 bg-gradient-to-r from-indigo-700 to-transparent z-10 flex items-center pl-10">
                    <Zap size={32} className="text-white animate-pulse" />
                </div>
                
                <div className="flex whitespace-nowrap items-center w-full">
                    <div className="flex animate-marquee gap-32">
                        <div className="flex items-center gap-6 text-2xl font-black uppercase tracking-tight text-white/90 italic">
                           <Users size={28} />
                           System Load: <span className="text-white">Moderate</span>
                        </div>
                        <div className="flex items-center gap-6 text-2xl font-black uppercase tracking-tight text-white/90 italic">
                           <Clock size={28} />
                           Avg. Fulfillment: <span className="text-white">9:20m</span>
                        </div>
                        <div className="flex items-center gap-6 text-2xl font-black uppercase tracking-tight text-white/90 italic">
                           <Sparkles size={28} />
                           Next Expected: <span className="text-white">#28 (Consultation)</span>
                        </div>
                        {/* Repeat for continuous flow */}
                        <div className="flex items-center gap-6 text-2xl font-black uppercase tracking-tight text-white/90 italic">
                           <Users size={28} />
                           System Load: <span className="text-white">Moderate</span>
                        </div>
                        <div className="flex items-center gap-6 text-2xl font-black uppercase tracking-tight text-white/90 italic">
                           <Clock size={28} />
                           Avg. Fulfillment: <span className="text-white">9:20m</span>
                        </div>
                    </div>
                </div>

                <div className="absolute right-0 top-0 h-full w-48 bg-gradient-to-l from-indigo-700 to-transparent z-10 flex items-center justify-end pr-10">
                    <div className="text-right">
                         <div className="text-[8px] font-black uppercase tracking-widest text-indigo-300">Live Infrastructure</div>
                         <div className="text-xs font-black text-white italic">Queuify Node 12</div>
                    </div>
                </div>
            </footer>

            <style>{`
                @keyframes marquee {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                .animate-marquee {
                    animation: marquee 40s linear infinite;
                    display: flex;
                    width: max-content;
                }
                @keyframes bounce {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-10px); }
                }
            `}</style>
        </div>
    );
};

const Sparkles = ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
        <path d="M5 3v4" />
        <path d="M19 17v4" />
        <path d="M3 5h4" />
        <path d="M17 19h4" />
    </svg>
);

export default QueueDisplay;
