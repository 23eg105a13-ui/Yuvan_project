import React, { useState, useEffect } from 'react';
import { LogIn, Menu, X } from 'lucide-react';

const Navbar = ({ onStart, onSignIn }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="fixed w-full flex justify-center z-[100] transition-all duration-500 pt-6 px-4 pointer-events-none">
            <nav className={`w-full max-w-7xl pointer-events-auto transition-all duration-500 overflow-hidden ${isScrolled ? 'glass-card !py-3 !rounded-[2rem] px-8 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)]' : 'bg-transparent py-4 px-4 sm:px-8'}`}>
                <div className="flex justify-between items-center">
                    {/* Logo Section */}
                    <div className="flex items-center gap-3 group cursor-pointer">
                        <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-xl shadow-indigo-500/20 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                            <span className="text-white font-black text-2xl tracking-tighter">Q</span>
                        </div>
                        <div className="flex flex-col -gap-1">
                            <span className="text-2xl font-black text-slate-900 tracking-tight leading-none">Queuify</span>
                            <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-[0.2em] leading-none mt-1">Smart Systems</span>
                        </div>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-10">
                        <div className="flex items-center gap-8 pr-8 border-r border-slate-200">
                            <a href="#features" className="text-sm font-bold text-slate-500 hover:text-indigo-600 transition-colors uppercase tracking-widest">Features</a>
                            <a href="#" className="text-sm font-bold text-slate-500 hover:text-indigo-600 transition-colors uppercase tracking-widest">Solutions</a>
                            <a href="#pricing" className="text-sm font-bold text-slate-500 hover:text-indigo-600 transition-colors uppercase tracking-widest">Pricing</a>
                        </div>
                        
                        <div className="flex items-center gap-4">
                            <button 
                                onClick={onSignIn}
                                className="text-slate-600 hover:text-indigo-600 font-bold flex items-center gap-2 px-4 py-2 transition-all active:scale-95"
                            >
                                <LogIn className="w-4 h-4" />
                                <span className="text-sm uppercase tracking-widest">Sign In</span>
                            </button>
                            <button
                                onClick={onStart}
                                className="premium-btn-primary !px-8 !py-3 !text-sm tracking-widest uppercase shadow-xl shadow-indigo-500/20 active:scale-95"
                            >
                                Get Started
                            </button>
                        </div>
                    </div>

                    {/* Mobile Toggle */}
                    <div className="md:hidden">
                        <button 
                            onClick={() => setIsMenuOpen(!isMenuOpen)} 
                            className="p-3 bg-slate-50 rounded-2xl border border-slate-200 text-slate-600 active:scale-90 transition-all"
                        >
                            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu Expansion */}
                <div className={`md:hidden transition-all duration-500 ease-in-out ${isMenuOpen ? 'max-h-96 mt-6 pb-6 opacity-100' : 'max-h-0 opacity-0'}`}>
                    <div className="flex flex-col gap-4">
                        <a href="#features" className="text-lg font-bold text-slate-900 px-2">Features</a>
                        <a href="#" className="text-lg font-bold text-slate-900 px-2">Solutions</a>
                        <a href="#pricing" className="text-lg font-bold text-slate-900 px-2">Pricing</a>
                        <div className="h-px bg-slate-100 my-2"></div>
                        <button onClick={onStart} className="premium-btn-primary w-full">Join Now</button>
                        <button onClick={onSignIn} className="premium-btn-secondary w-full">Sign In</button>
                    </div>
                </div>
            </nav>
        </div>
    );
};

export default Navbar;
