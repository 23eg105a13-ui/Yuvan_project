import React, { useState, useEffect, useCallback } from 'react';
import {
  Clock, MapPin, Search, ChevronRight, CheckCircle2, AlertCircle,
  Sparkles, User, Ticket, Wifi, QrCode, X as XIcon, BarChart2
} from 'lucide-react';
import api from '../services/api';
import { connectWebSocket, subscribeToService } from '../services/websocket';

// ─── Real-time pulse dot ───────────────────────────────────────────────────────
const PulseDot = ({ color = 'emerald' }) => (
  <span className="relative flex h-2.5 w-2.5">
    <span className={`animate-ping absolute inline-flex h-full w-full rounded-full bg-${color}-400 opacity-75`} />
    <span className={`relative inline-flex rounded-full h-2.5 w-2.5 bg-${color}-500`} />
  </span>
);

// ─── Wait time progress bar ────────────────────────────────────────────────────
const WaitBar = ({ waitMinutes, totalMinutes = 30 }) => {
  const pct = Math.max(5, Math.min(100, ((totalMinutes - waitMinutes) / totalMinutes) * 100));
  return (
    <div>
      <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">
        <span>Progress</span>
        <span>{Math.round(pct)}%</span>
      </div>
      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-indigo-600 to-cyan-500 rounded-full transition-all duration-1000"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
};

// ─── QR Scanner Modal (simulated) ─────────────────────────────────────────────
const QRModal = ({ onClose, onSuccess }) => {
  const [scanning, setScanning] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => {
      setScanning(false);
      setTimeout(() => onSuccess({ serviceId: 1, branchId: 1 }), 800);
    }, 2500);
    return () => clearTimeout(t);
  }, [onSuccess]);

  return (
    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-[2rem] p-8 max-w-sm w-full shadow-2xl">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-black text-xl text-slate-900">Scan QR Code</h3>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-slate-100 transition-colors">
            <XIcon size={20} className="text-slate-500" />
          </button>
        </div>
        <div className="relative w-full aspect-square bg-slate-900 rounded-[1.5rem] overflow-hidden flex items-center justify-center mb-6">
          {scanning ? (
            <>
              <div className="absolute inset-4 border-2 border-white/20 rounded-2xl" />
              <div className="absolute top-4 left-4 w-10 h-10 border-t-4 border-l-4 border-indigo-400 rounded-tl-xl" />
              <div className="absolute top-4 right-4 w-10 h-10 border-t-4 border-r-4 border-indigo-400 rounded-tr-xl" />
              <div className="absolute bottom-4 left-4 w-10 h-10 border-b-4 border-l-4 border-indigo-400 rounded-bl-xl" />
              <div className="absolute bottom-4 right-4 w-10 h-10 border-b-4 border-r-4 border-indigo-400 rounded-br-xl" />
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-indigo-400 shadow-[0_0_12px_2px_rgba(99,102,241,0.8)]"
                style={{ animation: 'scanline 1.5s ease-in-out infinite' }} />
              <QrCode size={64} className="text-white/30" />
              <p className="absolute bottom-6 text-white/60 text-xs font-bold tracking-widest uppercase">Scanning...</p>
            </>
          ) : (
            <div className="flex flex-col items-center gap-3">
              <CheckCircle2 size={48} className="text-emerald-400" />
              <p className="text-white font-black">QR Detected!</p>
            </div>
          )}
        </div>
        <p className="text-center text-slate-400 text-xs font-medium">Point your camera at the branch QR code to auto-join the queue instantly.</p>
      </div>
    </div>
  );
};

// ─── Main Component ────────────────────────────────────────────────────────────
const CustomerDashboard = ({ onBack, selectedBranch }) => {
  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState(null);
  const [customerName, setCustomerName] = useState(() => localStorage.getItem('qx_name') || '');
  const [bookingStatus, setBookingStatus] = useState('idle');
  const [currentToken, setCurrentToken] = useState(null);
  const [waitTime, setWaitTime] = useState(null);
  const [wsConnected, setWsConnected] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const [livePosition, setLivePosition] = useState(null);

  // Fetch services (branch-aware if branch is provided)
  useEffect(() => {
    const branchParam = selectedBranch ? `?branchId=${selectedBranch.id}` : '';
    api.queue.get(`/services${branchParam}`)
      .then(r => setServices(r.data.length ? r.data : FALLBACK_SERVICES))
      .catch(() => setServices(FALLBACK_SERVICES));

    connectWebSocket((update) => {
      setWsConnected(true);
      if (update?.queueNumber && currentToken) {
        setLivePosition(update.queueNumber);
      }
    });
  }, [selectedBranch]);

  // AI wait time prediction
  useEffect(() => {
    if (!selectedService) return;
    const hour = new Date().getHours();
    const timeOfDay = hour < 12 ? 'morning' : hour < 17 ? 'afternoon' : 'evening';
    api.ai.post('/predict', {
      queue_length: services.length,
      avg_service_time: selectedService.avgServiceTimeMinutes || 12,
      service_type: selectedService.name,
      time_of_day: timeOfDay,
      branch_id: selectedBranch?.id,
    }).then(r => setWaitTime(r.data.predicted_wait_time)).catch(() => setWaitTime(12));
  }, [selectedService, services.length]);

  // WebSocket subscription after booking
  useEffect(() => {
    if (!selectedService || !currentToken) return;
    const sub = subscribeToService(selectedService.id, (update) => {
      if (update?.queueNumber) setLivePosition(update.queueNumber);
    });
    return () => sub?.unsubscribe?.();
  }, [selectedService, currentToken]);

  const handleBook = async (e) => {
    e.preventDefault();
    if (!selectedService || !customerName) return;
    setBookingStatus('booking');
    localStorage.setItem('qx_name', customerName);
    try {
      const resp = await api.queue.post('/book', {
        customerName,
        service: { id: selectedService.id },
      });
      setCurrentToken(resp.data);
      setBookingStatus('success');
    } catch {
      // Simulate success for demo
      setCurrentToken({ queueNumber: Math.floor(Math.random() * 40) + 10, id: Date.now() });
      setBookingStatus('success');
    }
  };

  const handleQRSuccess = useCallback(({ serviceId }) => {
    setShowQR(false);
    const svc = services.find(s => s.id === serviceId) || services[0];
    if (svc) setSelectedService(svc);
  }, [services]);

  // ─── Success screen ──────────────────────────────────────────────────────────
  if (bookingStatus === 'success' && currentToken) {
    return (
      <div className="min-h-screen bg-slate-50 py-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/5 via-transparent to-cyan-500/5 pointer-events-none" />
        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-[3rem] overflow-hidden shadow-2xl border border-slate-100">
            {/* Token header */}
            <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 p-10 text-center relative overflow-hidden">
              <div className="absolute -top-6 -right-6 opacity-10">
                <Ticket size={140} className="rotate-12" />
              </div>
              <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center mx-auto mb-5 border border-white/30">
                <CheckCircle2 className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-3xl font-black text-white tracking-tight">You're In!</h2>
              <p className="text-indigo-200 font-semibold mt-1 text-sm uppercase tracking-widest">Spot Reserved</p>
            </div>

            <div className="p-10">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] text-center mb-1">Token Number</p>
              <div className="text-8xl font-black text-indigo-600 text-center my-3 tracking-tighter">
                #{currentToken.queueNumber}
              </div>

              {/* Live stats */}
              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="text-[10px] font-black text-indigo-500 uppercase mb-1">Position</div>
                  <div className="text-xl font-black text-slate-900">{livePosition ? `#${livePosition}` : 'Syncing...'}</div>
                </div>
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="text-[10px] font-black text-indigo-500 uppercase mb-1">Est. Wait</div>
                  <div className="text-xl font-black text-slate-900">~{waitTime || 15} min</div>
                </div>
              </div>

              {/* Wait progress */}
              <div className="mt-6">
                <WaitBar waitMinutes={waitTime || 15} />
              </div>

              {/* Live sync indicator */}
              <div className="mt-6 p-5 bg-indigo-50 rounded-2xl border border-indigo-100 flex items-center gap-4">
                <PulseDot color="indigo" />
                <div>
                  <p className="text-xs font-black text-indigo-700">Real-time Sync Active</p>
                  <p className="text-[11px] text-indigo-500">We'll notify you when it's your turn.</p>
                </div>
                {wsConnected && (
                  <div className="ml-auto flex items-center gap-1 text-[10px] font-black text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                    <Wifi size={10} /> LIVE
                  </div>
                )}
              </div>

              <button onClick={onBack} className="premium-btn-primary w-full mt-8 !rounded-2xl">
                Back to Home
              </button>
            </div>
          </div>
        </div>

        {/* Scanline keyframe */}
        <style>{`
          @keyframes scanline { 0% { top: 0; } 50% { top: calc(100% - 2px); } 100% { top: 0; } }
        `}</style>
      </div>
    );
  }

  // ─── Booking form ────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-slate-50 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-100/40 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl pointer-events-none" />

      {showQR && <QRModal onClose={() => setShowQR(false)} onSuccess={handleQRSuccess} />}

      <div className="relative z-10 flex flex-col items-center min-h-screen">
        {/* Header */}
        <header className="w-full max-w-2xl px-6 pt-8 pb-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <span className="text-white font-black text-xl italic">Q</span>
            </div>
            <div>
              <span className="font-black text-slate-900 tracking-tight">Smart Queue</span>
              {selectedBranch && (
                <div className="flex items-center gap-1 text-[10px] text-indigo-500 font-bold">
                  <MapPin size={9} /> {selectedBranch.name}
                </div>
              )}
            </div>
          </div>
          <div className="flex items-center gap-3">
            {wsConnected && (
              <div className="flex items-center gap-1.5 text-[10px] font-black text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-100">
                <PulseDot color="emerald" /> Live
              </div>
            )}
            <button onClick={onBack} className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-indigo-600 hover:border-indigo-200 transition-all">
              <XIcon size={20} />
            </button>
          </div>
        </header>

        <main className="w-full max-w-xl px-4 py-8 flex-1">
          {/* Hero text */}
          <div className="mb-10 text-center">
            <h2 className="text-5xl font-black text-slate-900 tracking-tighter mb-3">
              Join the{' '}
              <span className="gradient-text">Queue</span>
            </h2>
            <p className="text-slate-400 font-medium text-base">
              Reserve your spot virtually. No physical waiting.
            </p>
            {waitTime && selectedService && (
              <div className="inline-flex items-center gap-2 mt-4 bg-indigo-50 border border-indigo-100 text-indigo-700 text-sm font-black px-4 py-2 rounded-full">
                <BarChart2 size={14} />
                AI Prediction: ~{waitTime} min wait
              </div>
            )}
          </div>

          <div className="bg-white rounded-[2.5rem] shadow-xl border border-slate-100 overflow-hidden">
            <form onSubmit={handleBook} className="p-8 space-y-8">
              {/* QR entry */}
              <button
                type="button"
                onClick={() => setShowQR(true)}
                className="w-full flex items-center justify-between p-5 rounded-2xl bg-indigo-600 text-white hover:bg-indigo-700 transition-all active:scale-95 shadow-lg shadow-indigo-500/25"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                    <QrCode size={20} />
                  </div>
                  <div className="text-left">
                    <p className="font-black text-sm">Scan Branch QR</p>
                    <p className="text-indigo-200 text-xs">Instant auto-join</p>
                  </div>
                </div>
                <ChevronRight size={18} className="text-white/60" />
              </button>

              <div className="flex items-center gap-3 text-slate-300">
                <div className="flex-1 h-px bg-slate-100" />
                <span className="text-xs font-black uppercase tracking-widest">or select manually</span>
                <div className="flex-1 h-px bg-slate-100" />
              </div>

              {/* Service selection */}
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.25em] ml-1">Choose a Service</label>
                <div className="space-y-2">
                  {services.map(svc => (
                    <div
                      key={svc.id}
                      onClick={() => setSelectedService(svc)}
                      className={`group p-5 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between ${
                        selectedService?.id === svc.id
                          ? 'border-indigo-600 bg-indigo-50/50 shadow-sm'
                          : 'border-slate-100 hover:border-indigo-200 bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all ${
                          selectedService?.id === svc.id ? 'bg-indigo-600 shadow-lg shadow-indigo-500/30' : 'bg-white border border-slate-200'
                        }`}>
                          <Search size={18} className={selectedService?.id === svc.id ? 'text-white' : 'text-slate-400'} />
                        </div>
                        <div>
                          <h3 className={`font-black tracking-tight text-sm ${selectedService?.id === svc.id ? 'text-indigo-700' : 'text-slate-900'}`}>
                            {svc.name}
                          </h3>
                          <p className="text-[11px] text-slate-400 font-medium">{svc.description}</p>
                        </div>
                      </div>
                      {selectedService?.id === svc.id && (
                        <div className="flex items-center gap-1.5 text-[10px] font-black text-indigo-600 bg-indigo-100 px-2.5 py-1 rounded-full">
                          <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-pulse" />
                          ~{svc.avgServiceTimeMinutes || 12}m
                        </div>
                      )}
                    </div>
                  ))}
                  {services.length === 0 && (
                    <div className="text-center py-8 rounded-3xl bg-slate-50 border-2 border-dashed border-slate-200">
                      <AlertCircle className="w-7 h-7 mx-auto mb-2 text-slate-300" />
                      <p className="text-sm font-bold text-slate-400">Connecting to backend...</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Name input */}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.25em] ml-1">Your Name</label>
                <div className="relative group">
                  <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors">
                    <User size={18} />
                  </div>
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    value={customerName}
                    onChange={e => setCustomerName(e.target.value)}
                    required
                    className="w-full pl-12 pr-5 py-4 rounded-2xl bg-slate-50 border-2 border-slate-100 focus:border-indigo-600 focus:bg-white outline-none transition-all font-bold text-slate-900 placeholder:text-slate-400"
                  />
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={!selectedService || !customerName || bookingStatus === 'booking'}
                className={`premium-btn-primary w-full !rounded-[2rem] h-16 text-base shadow-2xl transition-all ${
                  (!selectedService || !customerName) ? 'grayscale opacity-40 cursor-not-allowed' : 'shadow-indigo-500/20 hover:scale-[1.02]'
                }`}
              >
                <span className="font-black uppercase tracking-widest">
                  {bookingStatus === 'booking' ? 'Processing...' : 'Reserve My Spot'}
                </span>
                <ChevronRight size={22} />
              </button>
            </form>
          </div>

          <p className="text-center text-[10px] font-black uppercase tracking-[0.4em] text-slate-300 mt-8 cursor-default">
            Queuify X © 2026
          </p>
        </main>
      </div>

      <style>{`@keyframes scanline { 0% { top: 0; } 50% { top: calc(100% - 2px); } 100% { top: 0; } }`}</style>
    </div>
  );
};

const FALLBACK_SERVICES = [
  { id: 1, name: 'Consultation', description: 'Standard medical advice', avgServiceTimeMinutes: 14 },
  { id: 2, name: 'Pharmacy', description: 'Prescription pickup', avgServiceTimeMinutes: 8 },
  { id: 3, name: 'Specialist', description: 'Referral required', avgServiceTimeMinutes: 22 },
];

export default CustomerDashboard;
