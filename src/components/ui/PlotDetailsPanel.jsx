import React, { useState } from 'react';
import { X, Maximize2, Compass, Home, CheckCircle2, ArrowRight, Info } from 'lucide-react';

const STATUS_BADGE = {
  Available: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
  Booked: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
  Sold: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
};

export default function PlotDetailsPanel({ plot, onClose, onEnquire }) {
  const [showSpecs, setShowSpecs] = useState(false);

  if (!plot) return null;

  return (
    <aside className="fixed right-4 md:right-6 top-20 z-30 w-[330px] max-w-[calc(100vw-2rem)] rounded-3xl bg-estate-950/88 backdrop-blur-2xl border border-gold-400/30 shadow-2xl overflow-hidden animate-in fade-in slide-in-from-right-4">
      {/* Header */}
      <div className="p-5 border-b border-white/10 flex items-start justify-between bg-gradient-to-br from-white/5 to-transparent">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] uppercase tracking-[0.2em] text-gold-300 font-semibold">
              Block {plot.block}
            </span>
            <span
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                STATUS_BADGE[plot.status]
              }`}
            >
              {plot.status}
            </span>
          </div>
          <h3 className="font-serif text-2xl text-white font-semibold mt-1">
            Plot {plot.plotNumber}
          </h3>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition"
          aria-label="Close plot details"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Key Metrics */}
      <div className="p-5 space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
            <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
              <Maximize2 className="w-3.5 h-3.5 text-gold-400" />
              Dimensions
            </div>
            <div className="text-sm font-semibold text-white mt-1">{plot.dimensions}</div>
          </div>
          <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
            <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
              <Home className="w-3.5 h-3.5 text-gold-400" />
              Plot Area
            </div>
            <div className="text-sm font-semibold text-white mt-1">
              {plot.areaSqFt.toLocaleString()} sq.ft
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between px-3.5 py-2.5 rounded-2xl bg-white/5 border border-white/10">
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <Compass className="w-4 h-4 text-gold-400" />
            <span>Orientation</span>
          </div>
          <span className="text-xs font-semibold text-white">{plot.facing}</span>
        </div>

        {/* Indicative Pricing */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-gold-500/15 to-gold-600/5 border border-gold-400/30">
          <div className="text-[11px] uppercase tracking-wider text-gold-300 font-medium">
            Indicative Valuation
          </div>
          <div className="text-2xl font-serif font-bold text-white mt-0.5">
            {plot.price}
          </div>
          <div className="text-[11px] text-slate-300 mt-1">
            {plot.hasVilla
              ? `Includes ${plot.villaStyleLabel || 'Constructed Luxury Villa'}`
              : 'Ready-to-Build Villa Plot'}
          </div>
        </div>

        {/* Expandable Architectural Details */}
        {showSpecs && (
          <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-xs text-slate-300 space-y-2">
            <div className="flex items-center gap-2 text-gold-300 font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Township Specifications
            </div>
            <ul className="space-y-1 text-[11px] text-slate-300 list-disc list-inside">
              <li>Underground fiber, power & rainwater harvesting</li>
              <li>24/7 smart perimeter security & RFID gate access</li>
              <li>{plot.isCorner ? 'Premium Corner Dual-Road Frontage' : 'Tree-lined 12m Avenue Frontage'}</li>
              <li>Title-clear freehold registration ready</li>
            </ul>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-2.5 pt-1">
          <button
            onClick={() => setShowSpecs((prev) => !prev)}
            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-medium text-white transition"
          >
            <Info className="w-3.5 h-3.5" />
            {showSpecs ? 'Hide Details' : 'View Details'}
          </button>
          <button
            onClick={() => onEnquire(plot)}
            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-gradient-to-r from-gold-400 to-gold-600 text-estate-950 text-xs font-semibold hover:brightness-110 transition shadow-lg"
          >
            <span>Enquire Now</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
}
