import React from 'react';
import { Compass, Map, Sparkles, Grid, PhoneCall, LogOut, ArrowRight } from 'lucide-react';

export default function TopNavbar({
  isEntered,
  activeNav,
  onNavAction,
  onOpenEnquiry,
  onEnterTownship,
  onExitExploration,
}) {
  const navItems = isEntered
    ? [
        { id: 'explore', label: 'Explore Township', icon: Compass },
        { id: 'masterplan', label: 'Master Plan', icon: Map },
        { id: 'amenities', label: 'Amenities', icon: Sparkles },
        { id: 'plots', label: 'Available Plots', icon: Grid },
      ]
    : [
        { id: 'about', label: 'About', icon: Compass },
        { id: 'masterplan', label: 'Master Plan', icon: Map },
        { id: 'blocks', label: 'Blocks', icon: Grid },
        { id: 'amenities', label: 'Amenities', icon: Sparkles },
        { id: 'plots', label: 'Available Plots', icon: Grid },
      ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 md:px-8 py-3.5 pointer-events-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        {/* Project Logo */}
        <button
          onClick={() => (isEntered ? onNavAction('explore') : window.scrollTo({ top: 0, behavior: 'smooth' }))}
          className="pointer-events-auto flex items-center gap-3 px-4 py-2 rounded-2xl bg-estate-950/80 backdrop-blur-xl border border-white/10 shadow-2xl hover:border-gold-400/50 transition"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gold-300 via-gold-500 to-gold-600 flex items-center justify-center text-estate-950 font-serif font-bold text-lg shadow-inner">
            V
          </div>
          <div className="text-left">
            <div className="font-serif text-sm md:text-base tracking-wider text-white font-semibold leading-none">
              VERIDIA GRAND
            </div>
            <div className="text-[10px] tracking-[0.22em] text-gold-300 uppercase mt-0.5">
              3D Township Estates
            </div>
          </div>
        </button>

        {/* Center Navigation Links */}
        <nav className="pointer-events-auto hidden lg:flex items-center gap-1 px-2 py-1.5 rounded-2xl bg-estate-950/80 backdrop-blur-xl border border-white/10 shadow-2xl">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = isEntered && activeNav === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavAction(item.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium tracking-wide transition-all ${
                  isActive
                    ? 'bg-gold-500 text-estate-950 shadow-md font-semibold'
                    : 'text-slate-200 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="pointer-events-auto flex items-center gap-2">
          {isEntered ? (
            <button
              onClick={onExitExploration}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-estate-950/85 backdrop-blur-xl border border-white/20 text-white text-xs font-semibold tracking-wide shadow-xl hover:bg-white/10 transition"
            >
              <LogOut className="w-3.5 h-3.5 text-gold-300" />
              <span>EXIT EXPLORATION</span>
            </button>
          ) : (
            <button
              onClick={onEnterTownship}
              className="hidden sm:flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-estate-950/85 backdrop-blur-xl border border-gold-400/50 text-gold-300 text-xs font-semibold tracking-wide shadow-xl hover:bg-gold-500 hover:text-estate-950 transition"
            >
              <span>3D Explore</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}

          <button
            onClick={onOpenEnquiry}
            className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-gold-400 to-gold-600 text-estate-950 text-xs font-semibold tracking-wide shadow-xl hover:brightness-110 transition"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>Contact</span>
          </button>
        </div>
      </div>
    </header>
  );
}
