import React, { useState, useEffect } from 'react';
import { BarChart2, TrendingUp, Users, Clock, Star, Activity } from 'lucide-react';
import api from '../services/api';

const BAR_COLORS = ['#6366f1', '#818cf8', '#a5b4fc', '#c7d2fe', '#e0e7ff', '#6366f1', '#818cf8', '#a5b4fc', '#c7d2fe', '#e0e7ff', '#6366f1', '#818cf8', '#a5b4fc'];

const MiniBarChart = ({ data, maxVal }) => (
  <div className="flex items-end gap-[3px] h-24">
    {data.map((d, i) => {
      const h = Math.max(4, (d.avg_wait / maxVal) * 96);
      return (
        <div key={i} className="flex flex-col items-center gap-1 flex-1 group relative">
          <div
            className="w-full rounded-t-lg transition-all duration-500 cursor-pointer hover:opacity-80"
            style={{ height: `${h}px`, background: BAR_COLORS[i % BAR_COLORS.length] }}
          />
          <span className="text-[8px] text-slate-400 font-bold">{d.hour}h</span>
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[9px] font-black px-2 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10">
            {d.avg_wait}m
          </div>
        </div>
      );
    })}
  </div>
);

const StatCard = ({ label, value, subtitle, icon: Icon, color }) => (
  <div className={`p-6 rounded-[1.5rem] bg-white border border-slate-100 shadow-sm hover:shadow-md transition-shadow`}>
    <div className="flex items-start justify-between mb-4">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
        <Icon size={18} className="text-white" />
      </div>
    </div>
    <div className={`text-3xl font-black tracking-tighter`}>{value}</div>
    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{label}</div>
    {subtitle && <div className="text-xs text-slate-300 font-medium mt-0.5">{subtitle}</div>}
  </div>
);

const AnalyticsDashboard = ({ branchId }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.ai.post('/analytics/summary', { branch_id: branchId })
      .then(r => setData(r.data))
      .catch(() => setData(MOCK_ANALYTICS))
      .finally(() => setLoading(false));
  }, [branchId]);

  if (loading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-pulse">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-32 bg-slate-100 rounded-[1.5rem]" />
        ))}
      </div>
    );
  }

  const maxWait = Math.max(...(data?.peak_hours || []).map(h => h.avg_wait), 1);

  return (
    <div className="space-y-8">
      {/* KPI cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Daily Customers" value={data.avg_daily_customers} icon={Users} color="bg-indigo-600" />
        <StatCard label="Avg Wait" value={`${data.avg_wait_time_minutes}m`} icon={Clock} color="bg-amber-500" />
        <StatCard label="Satisfaction" value={`${data.satisfaction_score}/5`} icon={Star} color="bg-emerald-500" />
        <StatCard label="Throughput/hr" value={data.throughput_per_hour} icon={Activity} color="bg-purple-500" />
      </div>

      {/* Peak hours chart */}
      <div className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="font-black text-slate-900 text-lg tracking-tight">Peak Hours</h3>
            <p className="text-[11px] text-slate-400 font-medium uppercase tracking-widest">Average wait time by hour</p>
          </div>
          <div className="flex items-center gap-2 text-[10px] font-black text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-full">
            <TrendingUp size={12} /> Today
          </div>
        </div>
        <MiniBarChart data={data.peak_hours || []} maxVal={maxWait} />
      </div>
    </div>
  );
};

const MOCK_ANALYTICS = {
  avg_daily_customers: 247,
  avg_wait_time_minutes: 14.3,
  satisfaction_score: 4.2,
  throughput_per_hour: 18.6,
  peak_hours: Array.from({ length: 13 }, (_, i) => ({
    hour: i + 8,
    avg_wait: Math.round(5 + Math.random() * 25),
  })),
};

export default AnalyticsDashboard;
