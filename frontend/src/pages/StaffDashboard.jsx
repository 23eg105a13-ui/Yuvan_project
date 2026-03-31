import React, { useState, useEffect } from 'react';
import { LayoutDashboard, Users, CheckCircle2, Play, SkipForward, LogOut, BarChart3, Settings, Bell, Search as SearchIcon, ChevronRight, User, Sparkles } from 'lucide-react';
import api from '../services/api';
import { connectWebSocket } from '../services/websocket';
import AnalyticsDashboard from '../components/AnalyticsDashboard';

const StaffDashboard = ({ onBack }) => {
    const [appointments, setAppointments] = useState([]);
    const [stats, setStats] = useState({ serving: 0, waiting: 0, completed: 0 });
    const [selectedCounter, setSelectedCounter] = useState(1);
    const [activeTab, setActiveTab] = useState('queue'); // 'queue' | 'insights'

    useEffect(() => {
        const fetchQueue = async () => {
            try {
                const resp = await api.queue.get('/active/1');
                setAppointments(resp.data);
                updateStats(resp.data);
            } catch (err) {
                console.error("Error fetching queue", err);
            }
        };
        fetchQueue();
        
        connectWebSocket((update) => {
            fetchQueue();
        });
    }, []);

    const updateStats = (data) => {
        setStats({
            serving: data.filter(a => a.status === 'CALLED').length,
            waiting: data.filter(a => a.status === 'PENDING').length,
            completed: 24 // Placeholder
        });
    };

    const handleCallNext = async (id) => {
        try {
            await api.queue.patch(`/${id}/call?counterId=${selectedCounter}`);
        } catch (err) {
            console.error("Call error", err);
        }
    };

    const handleComplete = async (id) => {
        try {
            await api.queue.patch(`/${id}/complete`);
        } catch (err) {
            console.error("Completion error", err);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex font-sans selection:bg-indigo-100 selection:text-indigo-900">
            {/* Sidebar */}
            <aside className="w-80 bg-white border-r border-slate-200 hidden lg:flex flex-col sticky top-0 h-screen">
                <div className="p-10 flex items-center gap-4">
                    <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-xl shadow-indigo-500/20">
                        <span className="text-white font-black text-2xl italic">Q</span>
                    </div>
                    <div>
                        <span className="text-2xl font-black text-slate-900 tracking-tighter">Queuify</span>
                        <div className="flex items-center gap-1.5 -mt-1">
                            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Enterprise</span>
                        </div>
                    </div>
                </div>

                <nav className="flex-1 px-6 space-y-1">
                    <div className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 mb-6 px-4">Core Console</div>
                    <button
                        onClick={() => setActiveTab('queue')}
                        className={`w-full flex items-center gap-4 px-6 py-4 rounded-[1.5rem] font-black shadow-lg transition-all hover:scale-[1.02] ${
                            activeTab === 'queue' ? 'bg-indigo-600 text-white shadow-indigo-500/20' : 'text-slate-500 hover:bg-slate-50 hover:text-indigo-600'
                        }`}>
                        <LayoutDashboard size={20} />
                        Queue Manager
                    </button>
                    <button
                        onClick={() => setActiveTab('insights')}
                        className={`w-full flex items-center gap-4 px-6 py-4 rounded-[1.5rem] font-bold transition-all group ${
                            activeTab === 'insights' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20 font-black' : 'text-slate-500 hover:bg-slate-50 hover:text-indigo-600'
                        }`}>
                        <BarChart3 size={20} className="group-hover:rotate-12 transition-transform" />
                        Insights Center
                    </button>
                    <button className="w-full flex items-center gap-4 px-6 py-4 text-slate-500 hover:bg-slate-50 hover:text-indigo-600 rounded-[1.5rem] font-bold transition-all group">
                        <Users size={20} className="group-hover:rotate-12 transition-transform" />
                        Waiters List
                    </button>
                    <button className="w-full flex items-center gap-4 px-6 py-4 text-slate-500 hover:bg-slate-50 hover:text-indigo-600 rounded-[1.5rem] font-bold transition-all group">
                        <Settings size={20} className="group-hover:rotate-12 transition-transform" />
                        Workspace Setup
                    </button>
                </nav>

                <div className="p-8 border-t border-slate-100">
                    <div className="bg-slate-50 p-4 rounded-3xl mb-6 flex items-center gap-4 border border-slate-100">
                        <div className="w-10 h-10 rounded-2xl bg-indigo-100 flex items-center justify-center text-indigo-600">
                            <User size={20} />
                        </div>
                        <div>
                            <p className="text-xs font-black text-slate-900">Staff Admin</p>
                            <p className="text-[10px] text-slate-400 font-bold uppercase">Main Counter</p>
                        </div>
                    </div>
                    <button
                        onClick={onBack}
                        className="w-full flex items-center justify-center gap-3 px-6 py-4 text-slate-400 hover:text-red-500 font-black transition-all hover:bg-red-50 rounded-2xl group"
                    >
                        <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
                        Exit Console
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8 lg:p-12 overflow-y-auto max-w-[1200px] mx-auto w-full">
                {activeTab === 'insights' && (
                    <>
                        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-16">
                            <div>
                                <h1 className="text-5xl font-black text-slate-900 tracking-tighter">Insights Center</h1>
                                <p className="text-slate-400 font-bold mt-2 uppercase tracking-widest text-xs italic">AI-Powered Analytics</p>
                            </div>
                        </header>
                        <AnalyticsDashboard />
                    </>
                )}
                {activeTab === 'queue' && (
                    <>
                    <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-16">
                        <div>
                            <h1 className="text-5xl font-black text-slate-900 tracking-tighter">Queue Console</h1>
                            <p className="text-slate-400 font-bold mt-2 uppercase tracking-widest text-xs italic">Live Operational Management</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="flex bg-white p-1.5 rounded-2xl shadow-sm border border-slate-200">
                                {[1, 2, 3].map(c => (
                                    <button
                                        key={c}
                                        onClick={() => setSelectedCounter(c)}
                                        className={`px-6 py-3 rounded-xl font-black text-sm transition-all ${selectedCounter === c ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:bg-slate-50'}`}
                                    >
                                        Counter {c}
                                    </button>
                                ))}
                            </div>
                            <button className="p-4 bg-white rounded-2xl border border-slate-200 text-slate-400 hover:text-indigo-600 transition-all relative">
                                 <Bell size={24} />
                                 <div className="absolute top-4 right-4 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></div>
                            </button>
                        </div>
                    </header>

                {/* Performance Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                    <div className="glass-card !bg-white p-10 hover:shadow-2xl transition-shadow border-indigo-100/50 border-l-8 border-l-indigo-600">
                        <div className="text-slate-400 text-[10px] font-black uppercase tracking-[0.25em] mb-4">Active Capacity</div>
                        <div className="text-6xl font-black text-indigo-600 tracking-tighter">{stats.serving}</div>
                        <div className="mt-4 flex items-center gap-2 text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full w-fit italic">
                           <Sparkles size={12} /> Priority Service
                        </div>
                    </div>
                    <div className="glass-card !bg-white p-10 hover:shadow-2xl transition-shadow border-amber-100/50 border-l-8 border-l-amber-500">
                        <div className="text-slate-400 text-[10px] font-black uppercase tracking-[0.25em] mb-4">Awaiting Service</div>
                        <div className="text-6xl font-black text-amber-500 tracking-tighter">{stats.waiting}</div>
                        <div className="mt-4 text-[11px] font-bold text-slate-400 italic">Expected spike in 20min</div>
                    </div>
                    <div className="glass-card !bg-white p-10 hover:shadow-2xl transition-shadow border-emerald-100/50 border-l-8 border-l-emerald-500">
                        <div className="text-slate-400 text-[10px] font-black uppercase tracking-[0.25em] mb-4">Velocity</div>
                        <div className="text-6xl font-black text-emerald-500 tracking-tighter">12<span className="text-2xl ml-1 font-bold">m/p</span></div>
                        <div className="mt-4 text-[11px] font-bold text-slate-400 italic">Optimal performance</div>
                    </div>
                </div>

                {/* Task Space */}
                <div className="glass-card !bg-white !p-0 overflow-hidden shadow-2xl">
                    <div className="px-10 py-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                        <div className="flex items-center gap-4">
                            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Active Roster</h2>
                            <span className="bg-indigo-600 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">{appointments.length} Total</span>
                        </div>
                        <div className="flex gap-4">
                            <div className="relative hidden xl:block">
                                <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                                <input type="text" placeholder="Search customer ID..." className="pl-12 pr-6 py-2 rounded-2xl bg-white border border-slate-200 text-sm font-bold focus:ring-2 focus:ring-indigo-100 focus:border-indigo-600 outline-none transition-all" />
                            </div>
                        </div>
                    </div>
                    
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] bg-white border-b border-slate-100">
                                    <th className="px-10 py-6 text-left">Unit Token</th>
                                    <th className="px-10 py-6 text-left">Customer Profile</th>
                                    <th className="px-10 py-6 text-left">Operational Status</th>
                                    <th className="px-10 py-6 text-right whitespace-nowrap">Control Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {appointments.map((apt) => (
                                    <tr key={apt.id} className={`group hover:bg-slate-50/80 transition-all ${apt.status === 'CALLED' ? 'bg-indigo-50/30' : ''}`}>
                                        <td className="px-10 py-8">
                                            <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center shadow-lg group-hover:bg-indigo-600 transition-colors">
                                                <span className="text-2xl font-black text-white italic">#{apt.queueNumber}</span>
                                            </div>
                                        </td>
                                        <td className="px-10 py-8">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-full bg-slate-200 flex-shrink-0 flex items-center justify-center font-black text-slate-500">
                                                    {apt.customerName?.charAt(0) || 'C'}
                                                </div>
                                                <div>
                                                   <div className="font-black text-slate-900 text-lg tracking-tight capitalize">{apt.customerName}</div>
                                                   <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1 italic">ID REG: {apt.id?.toString().slice(-6) || 'N/A'}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-10 py-8">
                                            <div className={`inline-flex items-center gap-2.5 px-5 py-2 rounded-full text-[10px] font-black tracking-[0.2em] uppercase border ${
                                                apt.status === 'CALLED' 
                                                ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-500/20' 
                                                : 'bg-white text-slate-400 border-slate-200'
                                            }`}>
                                                <div className={`w-1.5 h-1.5 rounded-full ${apt.status === 'CALLED' ? 'bg-white animate-pulse' : 'bg-slate-300'}`}></div>
                                                {apt.status}
                                            </div>
                                        </td>
                                        <td className="px-10 py-8 text-right whitespace-nowrap">
                                            <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                                                {apt.status === 'PENDING' ? (
                                                    <button
                                                        onClick={() => handleCallNext(apt.id)}
                                                        className="flex items-center gap-3 bg-indigo-600 text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-700 shadow-xl shadow-indigo-500/20 active:scale-95 transition-all"
                                                    >
                                                        <Play size={14} fill="currentColor" />
                                                        Summon
                                                    </button>
                                                ) : (
                                                    <div className="flex gap-3">
                                                        <button className="flex items-center gap-3 bg-white border border-slate-200 text-slate-400 px-6 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:text-slate-900 hover:border-slate-900 transition-all active:scale-95">
                                                            <SkipForward size={14} />
                                                            Skip
                                                        </button>
                                                        <button
                                                            onClick={() => handleComplete(apt.id)}
                                                            className="flex items-center gap-3 bg-emerald-600 text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-emerald-700 shadow-xl shadow-emerald-500/20 active:scale-95 transition-all"
                                                        >
                                                            <CheckCircle2 size={14} />
                                                            Finish
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                            {/* Static Placeholder for non-hover */}
                                            <div className="group-hover:hidden flex justify-end">
                                                <div className="w-10 h-10 rounded-full border-2 border-slate-100 flex items-center justify-center text-slate-200">
                                                     <ChevronRight size={18} />
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {appointments.length === 0 && (
                                    <tr>
                                        <td colSpan="4" className="py-32 text-center">
                                            <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-8 animate-pulse border-2 border-dashed border-slate-200">
                                                <Users size={40} className="text-slate-200" />
                                            </div>
                                            <h3 className="text-3xl font-black text-slate-900 tracking-tighter mb-2">Workspace Quiet</h3>
                                            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Monitoring for inbound traffic</p>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="mt-20 p-10 bg-indigo-900 rounded-[3rem] relative overflow-hidden shadow-2xl">
                     <div className="relative z-10 lg:flex items-center justify-between">
                         <div>
                             <h3 className="text-3xl font-black text-white tracking-tight">Need smart insights?</h3>
                             <p className="text-indigo-200 font-medium mt-2">Generate our AI operational report for this morning.</p>
                         </div>
                         <button
                             onClick={() => setActiveTab('insights')}
                             className="mt-8 lg:mt-0 px-10 py-5 bg-white text-indigo-900 rounded-[2rem] font-black uppercase tracking-widest hover:bg-slate-100 transition-all active:scale-95 shadow-xl">
                             View Insights
                         </button>
                     </div>
                     <BarChart3 className="absolute -bottom-10 -right-10 text-white opacity-5 w-64 h-64 -rotate-12" />
                </div>
                    </>
                )}
            </main>
        </div>
    );
};

export default StaffDashboard;
