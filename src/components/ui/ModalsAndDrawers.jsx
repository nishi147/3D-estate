import React, { useState } from 'react';
import { X, Sparkles, MapPin, CheckCircle, Send, Grid } from 'lucide-react';
import { AMENITIES_DATA, PLOTS_DATA } from '../../data/townshipData';

export function AmenitiesDrawer({ open, onClose, onFlyToAmenity }) {
  if (!open) return null;

  return (
    <div className="fixed right-4 md:right-6 top-20 z-30 w-[350px] max-w-[calc(100vw-2rem)] max-h-[75vh] flex flex-col rounded-3xl bg-estate-950/88 backdrop-blur-2xl border border-white/15 shadow-2xl overflow-hidden">
      <div className="p-4 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-gold-400" />
          <h3 className="font-serif text-lg text-white font-semibold">Township Amenities</h3>
        </div>
        <button onClick={onClose} className="p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-white/10">
          <X className="w-4 h-4" />
        </button>
      </div>
      <div className="p-4 space-y-3 overflow-y-auto">
        {AMENITIES_DATA.map((item) => (
          <button
            key={item.id}
            onClick={() => onFlyToAmenity(item)}
            className="w-full text-left p-3.5 rounded-2xl bg-white/5 hover:bg-gold-500/15 border border-white/10 hover:border-gold-400/50 transition group"
          >
            <div className="text-[10px] uppercase tracking-widest text-gold-300 font-semibold">
              {item.category}
            </div>
            <div className="text-sm font-semibold text-white group-hover:text-gold-300 mt-0.5 flex items-center justify-between">
              <span>{item.name}</span>
              <MapPin className="w-3.5 h-3.5 text-gold-400 shrink-0" />
            </div>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">{item.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

export function AvailablePlotsDrawer({ open, onClose, onSelectPlot }) {
  const [filterBlock, setFilterBlock] = useState('ALL');
  const [onlyAvailable, setOnlyAvailable] = useState(true);

  if (!open) return null;

  const filtered = PLOTS_DATA.filter((p) => {
    if (filterBlock !== 'ALL' && p.block !== filterBlock) return false;
    if (onlyAvailable && p.status !== 'Available') return false;
    return true;
  });

  return (
    <div className="fixed right-4 md:right-6 top-20 z-30 w-[360px] max-w-[calc(100vw-2rem)] max-h-[75vh] flex flex-col rounded-3xl bg-estate-950/88 backdrop-blur-2xl border border-white/15 shadow-2xl overflow-hidden">
      <div className="p-4 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Grid className="w-4 h-4 text-gold-400" />
          <h3 className="font-serif text-lg text-white font-semibold">
            Plot Inventory ({filtered.length})
          </h3>
        </div>
        <button onClick={onClose} className="p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-white/10">
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="px-4 pt-3 pb-2 flex items-center justify-between gap-2 border-b border-white/10">
        <div className="flex gap-1">
          {['ALL', 'A', 'B', 'C', 'D'].map((b) => (
            <button
              key={b}
              onClick={() => setFilterBlock(b)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition ${
                filterBlock === b ? 'bg-gold-500 text-estate-950' : 'bg-white/5 text-slate-300 hover:bg-white/10'
              }`}
            >
              {b}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-1.5 text-[11px] text-slate-300 cursor-pointer">
          <input
            type="checkbox"
            checked={onlyAvailable}
            onChange={(e) => setOnlyAvailable(e.target.checked)}
            className="accent-gold-500"
          />
          Available
        </label>
      </div>

      <div className="p-3 space-y-2 overflow-y-auto">
        {filtered.map((plot) => (
          <button
            key={plot.id}
            onClick={() => onSelectPlot(plot)}
            className="w-full flex items-center justify-between p-3 rounded-2xl bg-white/5 hover:bg-gold-500/15 border border-white/10 hover:border-gold-400/50 transition text-left"
          >
            <div>
              <div className="text-xs font-semibold text-white">
                Plot {plot.plotNumber} <span className="text-slate-400 font-normal">• {plot.dimensions}</span>
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">
                {plot.areaSqFt.toLocaleString()} sq.ft • {plot.hasVilla ? 'Villa Included' : 'Open Plot'}
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs font-semibold text-gold-300">{plot.price}</div>
              <div
                className={`text-[10px] font-medium ${
                  plot.status === 'Available'
                    ? 'text-emerald-400'
                    : plot.status === 'Booked'
                    ? 'text-amber-400'
                    : 'text-rose-400'
                }`}
              >
                {plot.status}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

export function EnquiryModal({ open, plot, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: '', email: '', phone: '', message: '' });
      onClose();
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-3xl bg-estate-900 border border-gold-400/35 shadow-2xl overflow-hidden">
        <div className="p-5 border-b border-white/10 flex items-center justify-between">
          <div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-gold-300 font-semibold">
              Private Concierge
            </div>
            <h3 className="font-serif text-xl text-white font-semibold mt-0.5">
              {plot ? `Enquire About Plot ${plot.plotNumber}` : 'Schedule a Private Tour'}
            </h3>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-white/10">
            <X className="w-4 h-4" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center space-y-3">
            <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto" />
            <h4 className="font-serif text-xl text-white">Request Received</h4>
            <p className="text-xs text-slate-300">
              Our senior estate advisor will reach out within 30 minutes with floor plans and pricing.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-5 space-y-3.5">
            <div>
              <label className="block text-[11px] text-slate-300 mb-1">Full Name</label>
              <input
                required
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Alex Morgan"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-gold-400"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] text-slate-300 mb-1">Email</label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="alex@domain.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-gold-400"
                />
              </div>
              <div>
                <label className="block text-[11px] text-slate-300 mb-1">Phone</label>
                <input
                  required
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+1 (555) 234-5678"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-gold-400"
                />
              </div>
            </div>
            <div>
              <label className="block text-[11px] text-slate-300 mb-1">Notes</label>
              <textarea
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder={
                  plot
                    ? `Interested in Plot ${plot.plotNumber} (${plot.dimensions}, ${plot.price}).`
                    : 'Requesting a guided 3D walkthrough and brochure.'
                }
                className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-gold-400"
              />
            </div>
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-gold-400 to-gold-600 text-estate-950 font-semibold text-sm hover:brightness-110 transition shadow-lg"
            >
              <Send className="w-4 h-4" />
              Submit Private Enquiry
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
