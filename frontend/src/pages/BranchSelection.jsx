import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { MapPin, Clock, Users, ChevronRight, Wifi, Zap, Star } from 'lucide-react';

// Fallback mock branches for demo/offline mode
const MOCK_BRANCHES = [
  { id: 1, name: 'Downtown Medical Hub', location: '42 Main Street, City Centre', latitude: 12.97, longitude: 77.59, activeQueue: 14, avgWait: 18 },
  { id: 2, name: 'Westside Clinic', location: '18 West Boulevard, Westside', latitude: 12.96, longitude: 77.55, activeQueue: 6, avgWait: 9 },
  { id: 3, name: 'North Express Centre', location: '7 North Ring Road, Northpark', latitude: 13.02, longitude: 77.60, activeQueue: 21, avgWait: 27 },
];

const QueueLoadBar = ({ count, max = 30 }) => {
  const pct = Math.min(100, (count / max) * 100);
  const color = pct < 40 ? 'bg-emerald-500' : pct < 75 ? 'bg-amber-500' : 'bg-red-500';
  return (
    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
      <div className={`h-full ${color} rounded-full transition-all duration-700`} style={{ width: `${pct}%` }} />
    </div>
  );
};

const BranchCard = ({ branch, onSelect, isSelected }) => {
  const load = branch.activeQueue <= 8 ? 'Low' : branch.activeQueue <= 18 ? 'Medium' : 'High';
  const loadColor = { Low: 'text-emerald-600 bg-emerald-50', Medium: 'text-amber-600 bg-amber-50', High: 'text-red-600 bg-red-50' }[load];

  return (
    <div
      onClick={() => onSelect(branch)}
      className={`group relative p-7 rounded-[2rem] border-2 cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
        isSelected
          ? 'border-indigo-600 bg-indigo-50/60 shadow-lg shadow-indigo-500/10'
          : 'border-slate-100 bg-white hover:border-indigo-200'
      }`}
    >
      {/* Selected indicator */}
      {isSelected && (
        <div className="absolute top-5 right-5 w-3 h-3 bg-indigo-600 rounded-full animate-pulse shadow-lg shadow-indigo-500/50" />
      )}

      <div className="flex items-start gap-5">
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all ${
          isSelected ? 'bg-indigo-600 shadow-lg shadow-indigo-500/30' : 'bg-slate-100 group-hover:bg-indigo-100'
        }`}>
          <MapPin size={22} className={isSelected ? 'text-white' : 'text-indigo-600'} />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <h3 className={`font-black text-lg tracking-tight ${isSelected ? 'text-indigo-700' : 'text-slate-900'}`}>
              {branch.name}
            </h3>
            <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${loadColor}`}>
              {load} Load
            </span>
          </div>
          <p className="text-xs text-slate-400 font-medium mt-1">{branch.location}</p>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <Users size={14} className="text-indigo-400" />
              <span className="font-bold">{branch.activeQueue} waiting</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <Clock size={14} className="text-indigo-400" />
              <span className="font-bold">~{branch.avgWait} min</span>
            </div>
          </div>

          <div className="mt-3">
            <QueueLoadBar count={branch.activeQueue} />
          </div>
        </div>
      </div>
    </div>
  );
};

const BranchSelection = ({ onBranchSelect, onBack }) => {
  const [branches, setBranches] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBranches = async () => {
      try {
        const res = await api.branch.get('/');
        setBranches(res.data.length ? res.data : MOCK_BRANCHES);
      } catch {
        setBranches(MOCK_BRANCHES);
      } finally {
        setLoading(false);
      }
    };
    fetchBranches();
  }, []);

  const handleContinue = () => {
    if (selected) onBranchSelect(selected);
  };

  return (
    <div className="min-h-screen bg-slate-50 relative overflow-hidden">
      {/* Background gradient blobs */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-100/50 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-100/40 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-2xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 text-indigo-700 text-[11px] font-black uppercase tracking-widest px-4 py-2 rounded-full mb-6">
            <Wifi size={12} className="animate-pulse" />
            Live Branch Status
          </div>
          <h1 className="text-5xl font-black text-slate-900 tracking-tighter mb-3">
            Choose Your{' '}
            <span className="gradient-text">Branch</span>
          </h1>
          <p className="text-slate-400 font-medium text-lg">
            We'll route you to the fastest available queue.
          </p>
        </div>

        {/* Branch list */}
        <div className="space-y-4 mb-8">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="h-36 rounded-[2rem] shimmer" />
              ))
            : branches.map(b => (
                <BranchCard
                  key={b.id}
                  branch={b}
                  isSelected={selected?.id === b.id}
                  onSelect={setSelected}
                />
              ))
          }
        </div>

        {/* Smart Routing Banner */}
        {selected && branches.length > 1 && (() => {
          const best = branches.reduce((a, b) => (a.avgWait < b.avgWait ? a : b));
          if (best.id !== selected.id) {
            return (
              <div className="mb-6 p-5 bg-amber-50 border border-amber-200 rounded-[1.5rem] flex items-start gap-4">
                <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Zap size={18} className="text-amber-600" />
                </div>
                <div>
                  <p className="text-sm font-black text-amber-800">Better option available</p>
                  <p className="text-xs text-amber-600 mt-0.5">
                    <strong>{best.name}</strong> has only ~{best.avgWait} min wait — {selected.avgWait - best.avgWait} min faster!
                  </p>
                </div>
                <button
                  onClick={() => setSelected(best)}
                  className="ml-auto text-xs font-black text-amber-700 underline underline-offset-2 whitespace-nowrap"
                >
                  Switch
                </button>
              </div>
            );
          }
          return (
            <div className="mb-6 p-5 bg-emerald-50 border border-emerald-200 rounded-[1.5rem] flex items-center gap-4">
              <Star size={18} className="text-emerald-600 flex-shrink-0" />
              <p className="text-sm font-black text-emerald-800">Great choice — this is the fastest branch right now!</p>
            </div>
          );
        })()}

        {/* Action buttons */}
        <div className="flex flex-col gap-3">
          <button
            disabled={!selected}
            onClick={handleContinue}
            className={`premium-btn-primary w-full !rounded-[2rem] h-16 text-base shadow-2xl transition-all ${
              !selected ? 'opacity-40 grayscale cursor-not-allowed' : 'shadow-indigo-500/25 hover:scale-[1.02]'
            }`}
          >
            <span className="font-black uppercase tracking-widest">Continue to Queue</span>
            <ChevronRight size={20} />
          </button>
          <button
            onClick={onBack}
            className="premium-btn-secondary w-full !rounded-[2rem] h-14 text-sm"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default BranchSelection;
