import React, { useState } from 'react';
import {
  ArrowRight,
  Trees,
  ShieldCheck,
  Sparkles,
  MapPin,
  Waves,
  Dumbbell,
  Baby,
  Footprints,
  Trophy,
  Building2,
  Compass,
  CheckCircle2,
  Send,
  Phone,
  Mail,
  Clock,
} from 'lucide-react';
import { BLOCK_INFO, PLOTS_DATA } from '../../data/townshipData';

const VILLA_SHOWCASE = [
  {
    key: 'cantileverLouvre',
    title: 'The Cantilever Louvre Villa',
    area: '3,440 sq.ft',
    config: '4 BHK + Sky Deck',
    accent: 'from-amber-500/20 to-stone-900',
    features: ['Cantilevered upper terrace', 'Vertical teakwood louver screen', 'Floor-to-ceiling sliding glass', 'Glass balcony balustrades'],
  },
  {
    key: 'grandPortico',
    title: 'Grand Portico Residence',
    area: '3,850 sq.ft',
    config: '5 BHK + Double-Height Foyer',
    accent: 'from-gold-500/20 to-slate-900',
    features: ['Monumental travertine portico', 'Private bronze carport canopy', 'Granite stepped driveway', 'Upper gallery terrace'],
  },
  {
    key: 'courtyardPool',
    title: 'Serenity Courtyard Villa',
    area: '3,600 sq.ft',
    config: '4 BHK + Plunge Pool',
    accent: 'from-cyan-500/20 to-slate-900',
    features: ['Private turquoise plunge pool', 'Timber pergola courtyard', 'Bridge upper master suite', 'Wrap-around garden lawn'],
  },
  {
    key: 'terracePavilion',
    title: 'Sky-Terrace Pavilion Villa',
    area: '4,100 sq.ft',
    config: '5 BHK + Rooftop Lounge',
    accent: 'from-emerald-500/20 to-slate-900',
    features: ['3-tier stepped elevation', 'Private rooftop sky pavilion', 'Wrap-around glass terrace', 'Dual-car granite forecourt'],
  },
];

const AMENITY_CARDS = [
  { icon: Building2, title: 'The Aurelia Clubhouse', desc: '28,000 sq.ft resort clubhouse with fine dining, banquet hall, co-working lounge & spa.' },
  { icon: Waves, title: 'Infinity Lagoon Pool', desc: 'Temperature-controlled resort swimming pool with sun deck, cabanas & kids splash pool.' },
  { icon: Trees, title: '4.5-Acre Central Park', desc: 'Serenity mirror lake, timber boardwalks, botanical trails & amphitheater lawn.' },
  { icon: Baby, title: 'Adventure Kids Play Area', desc: 'EPDM-cushioned play arena with climbing towers, swings, slides & shaded parent seating.' },
  { icon: Footprints, title: '1.2 km Jogging Track', desc: 'Dedicated rubberized walking & jogging loop encircled by mature canopy trees.' },
  { icon: Trophy, title: 'Sports & Fitness Arena', desc: 'Floodlit tennis court, half-basketball court, indoor badminton & technogym studio.' },
  { icon: Dumbbell, title: 'Wellness & Yoga Deck', desc: 'Open-air lakeside meditation pavilion, sauna & holistic wellness studio.' },
  { icon: ShieldCheck, title: '24/7 Smart Security', desc: 'Monumental gated entry, RFID boom barriers, CCTV perimeter & 24/7 concierge.' },
];

const LOCATION_HIGHLIGHTS = [
  { place: 'Outer Ring Expressway', time: '4 Mins', dist: '2.2 km', tag: 'Connectivity' },
  { place: 'International Business & IT Corridor', time: '12 Mins', dist: '7.5 km', tag: 'Workplaces' },
  { place: 'Oakridge International School', time: '8 Mins', dist: '4.8 km', tag: 'Education' },
  { place: 'Apollo Multi-Specialty Hospital', time: '10 Mins', dist: '6.1 km', tag: 'Healthcare' },
  { place: 'Grand Galleria Luxury Mall', time: '14 Mins', dist: '8.9 km', tag: 'Retail' },
  { place: 'International Airport', time: '28 Mins', dist: '24.0 km', tag: 'Aviation' },
];

export default function LandingWebsite({
  onEnterTownship,
  onEnterBlock,
  onEnterPlot,
}) {
  const [blockFilter, setBlockFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('Available');
  const [form, setForm] = useState({ name: '', phone: '', block: 'Block A', message: '' });
  const [formSent, setFormSent] = useState(false);

  const visiblePlots = PLOTS_DATA.filter((p) => {
    if (blockFilter !== 'ALL' && p.block !== blockFilter) return false;
    if (statusFilter !== 'ALL' && p.status !== statusFilter) return false;
    return true;
  }).slice(0, 12);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setFormSent(true);
    setTimeout(() => {
      setFormSent(false);
      setForm({ name: '', phone: '', block: 'Block A', message: '' });
    }, 3000);
  };

  return (
    <div className="relative z-10 bg-estate-950 text-white">
      {/* 1. ABOUT THE PROJECT */}
      <section id="about" className="py-20 md:py-28 px-4 md:px-8 border-t border-white/10 bg-gradient-to-b from-estate-950 to-estate-900">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/15 border border-gold-400/30 text-[11px] uppercase tracking-[0.22em] text-gold-300 font-semibold">
              <Sparkles className="w-3.5 h-3.5" /> About The Project
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-semibold leading-tight">
              A 48-Acre Architectural Sanctuary Crafted for Generational Living
            </h2>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              Veridia Grand Estates blends contemporary Indian luxury architecture with expansive ecological landscapes. Designed around a 4.5-acre central lake park and four private residential enclaves, every avenue is lined with mature palms, underground utilities, and bespoke villas.
            </p>
            <div className="grid grid-cols-3 gap-4 pt-4">
              {[
                { val: '48 Acres', label: 'Masterplanned Land' },
                { val: '65%', label: 'Open Green Cover' },
                { val: '4 Blocks', label: 'Low-Density Enclaves' },
              ].map((stat, i) => (
                <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="font-serif text-xl md:text-2xl font-bold text-gold-300">{stat.val}</div>
                  <div className="text-xs text-slate-400 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 grid sm:grid-cols-2 gap-4">
            {[
              { title: 'Grand Triumphal Entry', desc: 'Monumental travertine gatehouse with automated RFID gates, water fountain plaza & 24/7 security.' },
              { title: 'Bespoke Villa Diversity', desc: 'Five distinct contemporary architectural elevations with private driveways, terraces & plunge pools.' },
              { title: 'Walkable Green Spine', desc: 'Dedicated pedestrian footpaths, zebra crossings, rubberized jogging tracks & lakeside boardwalks.' },
              { title: 'Future-Ready Infrastructure', desc: '100% underground power & fiber, rainwater harvesting, EV charging bays & solar streetlighting.' },
            ].map((item, idx) => (
              <div key={idx} className="p-6 rounded-3xl bg-white/[0.04] border border-white/10 hover:border-gold-400/40 transition">
                <div className="w-9 h-9 rounded-xl bg-gold-500/20 text-gold-300 flex items-center justify-center font-serif font-bold mb-3">
                  0{idx + 1}
                </div>
                <h3 className="font-serif text-lg font-semibold text-white">{item.title}</h3>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. MASTER PLAN */}
      <section id="masterplan" className="py-20 md:py-24 px-4 md:px-8 bg-estate-900 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-[11px] uppercase tracking-[0.22em] text-gold-300 font-semibold">
                Township Blueprint
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-semibold mt-1">
                Interactive Master Plan
              </h2>
              <p className="text-sm text-slate-300 mt-2 max-w-2xl">
                Symmetrically planned around the Emerald Central Park & Serenity Lake, connecting Blocks A, B, C & D via 24m tree-lined avenues.
              </p>
            </div>
            <button
              onClick={onEnterTownship}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-gold-400 to-gold-600 text-estate-950 text-xs font-semibold uppercase tracking-wider hover:brightness-110 transition shadow-lg self-start"
            >
              <span>Launch 3D Master Plan</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Architectural Masterplan Schematic Grid */}
          <div className="p-6 md:p-8 rounded-3xl bg-estate-950/90 border border-gold-400/25 shadow-2xl">
            <div className="grid md:grid-cols-3 gap-4 items-stretch">
              <button
                onClick={() => onEnterBlock('A')}
                className="p-6 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 hover:border-gold-400 text-left transition group"
              >
                <div className="text-xs font-semibold text-gold-300 uppercase tracking-wider">Northwest Sector</div>
                <div className="font-serif text-2xl font-semibold mt-1 group-hover:text-gold-300">Block A</div>
                <div className="text-xs text-slate-300 mt-1">Sovereign Villas • 10 Plots • Pocket Gazebo Park</div>
              </button>

              <div className="p-6 rounded-2xl bg-sky-950/40 border border-sky-400/30 flex flex-col justify-center text-center">
                <div className="text-[11px] uppercase tracking-widest text-sky-300 font-semibold">North Spine</div>
                <div className="font-serif text-xl font-semibold mt-1">Aurelia Clubhouse & Infinity Pool</div>
                <div className="text-xs text-slate-300 mt-1">28,000 sq.ft Resort Hub & Visitor Parking</div>
              </div>

              <button
                onClick={() => onEnterBlock('B')}
                className="p-6 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 hover:border-gold-400 text-left transition group"
              >
                <div className="text-xs font-semibold text-gold-300 uppercase tracking-wider">Northeast Sector</div>
                <div className="font-serif text-2xl font-semibold mt-1 group-hover:text-gold-300">Block B</div>
                <div className="text-xs text-slate-300 mt-1">Botanical Enclave • 10 Plots • Meditation Lawn</div>
              </button>

              <div className="md:col-span-3 p-5 rounded-2xl bg-gradient-to-r from-emerald-900/30 via-teal-900/40 to-emerald-900/30 border border-emerald-400/30 text-center">
                <div className="text-[11px] uppercase tracking-[0.2em] text-emerald-300 font-semibold">Central Heart</div>
                <div className="font-serif text-2xl font-semibold text-white mt-0.5">
                  Emerald Central Park, Serenity Lake & 1.2 km Jogging Ring
                </div>
              </div>

              <button
                onClick={() => onEnterBlock('C')}
                className="p-6 rounded-2xl bg-blue-950/35 border border-blue-400/30 hover:border-gold-400 text-left transition group"
              >
                <div className="text-xs font-semibold text-gold-300 uppercase tracking-wider">Southwest Sector</div>
                <div className="font-serif text-2xl font-semibold mt-1 group-hover:text-gold-300">Block C</div>
                <div className="text-xs text-slate-300 mt-1">Heritage Courtyard • 10 Plots • Kids Play Arena</div>
              </button>

              <div className="p-6 rounded-2xl bg-amber-950/35 border border-gold-400/40 flex flex-col justify-center text-center">
                <div className="text-[11px] uppercase tracking-widest text-gold-300 font-semibold">South Boulevard</div>
                <div className="font-serif text-xl font-semibold mt-1">Grand Entrance Gatehouse</div>
                <div className="text-xs text-slate-300 mt-1">Triumphal Arch, Fountain Plaza & Security</div>
              </div>

              <button
                onClick={() => onEnterBlock('D')}
                className="p-6 rounded-2xl bg-amber-950/30 border border-amber-400/30 hover:border-gold-400 text-left transition group"
              >
                <div className="text-xs font-semibold text-gold-300 uppercase tracking-wider">Southeast Sector</div>
                <div className="font-serif text-2xl font-semibold mt-1 group-hover:text-gold-300">Block D</div>
                <div className="text-xs text-slate-300 mt-1">Promenade Residences • 10 Plots • Retail Plaza</div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. RESIDENTIAL BLOCKS */}
      <section id="blocks" className="py-20 md:py-24 px-4 md:px-8 bg-estate-950 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10">
            <span className="text-[11px] uppercase tracking-[0.22em] text-gold-300 font-semibold">
              Four Distinct Enclaves
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold mt-1">Residential Blocks</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Object.values(BLOCK_INFO).map((block) => (
              <div
                key={block.id}
                className="rounded-3xl bg-estate-900 border border-white/10 hover:border-gold-400/50 p-6 flex flex-col justify-between transition shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 rounded-full bg-gold-500/15 text-gold-300 text-xs font-bold tracking-wider">
                      BLOCK {block.id}
                    </span>
                    <Compass className="w-4 h-4 text-slate-400" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-white">{block.name}</h3>
                  <p className="text-xs text-slate-300 mt-2 leading-relaxed">{block.tagline}</p>
                  <ul className="mt-4 space-y-2">
                    {block.highlights.map((h, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-slate-200">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => onEnterBlock(block.id)}
                  className="mt-6 w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/10 hover:bg-gold-500 hover:text-estate-950 text-xs font-semibold transition"
                >
                  <span>Explore Block {block.id} in 3D</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. AMENITIES */}
      <section id="amenities" className="py-20 md:py-24 px-4 md:px-8 bg-estate-900 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10">
            <span className="text-[11px] uppercase tracking-[0.22em] text-gold-300 font-semibold">
              Curated Lifestyle
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold mt-1">
              World-Class Township Amenities
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {AMENITY_CARDS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-3xl bg-white/[0.04] border border-white/10 hover:border-gold-400/40 transition"
                >
                  <div className="w-11 h-11 rounded-2xl bg-gold-500/15 border border-gold-400/30 flex items-center justify-center text-gold-300 mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-white">{item.title}</h3>
                  <p className="text-xs text-slate-300 mt-2 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. LUXURY HOMES */}
      <section id="luxury-homes" className="py-20 md:py-24 px-4 md:px-8 bg-estate-950 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[11px] uppercase tracking-[0.22em] text-gold-300 font-semibold">
                Architectural Collection
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-semibold mt-1">
                Modern Luxury Villas
              </h2>
            </div>
            <button
              onClick={onEnterTownship}
              className="text-xs font-semibold text-gold-300 hover:text-gold-200 flex items-center gap-1.5"
            >
              <span>Inspect All Villas in 3D</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {VILLA_SHOWCASE.map((villa) => (
              <div
                key={villa.key}
                className={`rounded-3xl bg-gradient-to-br ${villa.accent} border border-white/15 p-7 flex flex-col justify-between shadow-xl`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs uppercase tracking-widest text-gold-300 font-semibold">
                      {villa.config}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-black/40 border border-white/15 text-xs font-medium text-white">
                      {villa.area}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-white mt-3">{villa.title}</h3>
                  <div className="grid sm:grid-cols-2 gap-2.5 mt-5">
                    {villa.features.map((f, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-200 bg-black/25 px-3 py-2 rounded-xl border border-white/10">
                        <CheckCircle2 className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs text-slate-300">Private compound wall, gate & granite driveway</span>
                  <button
                    onClick={onEnterTownship}
                    className="px-4 py-2 rounded-xl bg-gold-500 text-estate-950 text-xs font-semibold hover:brightness-110 transition"
                  >
                    View in 3D
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. LOCATION ADVANTAGES */}
      <section id="location" className="py-20 md:py-24 px-4 md:px-8 bg-estate-900 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10">
            <span className="text-[11px] uppercase tracking-[0.22em] text-gold-300 font-semibold">
              Prime Connectivity
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold mt-1">
              Location Advantages
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {LOCATION_HIGHLIGHTS.map((loc, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-gold-300 font-semibold">
                      {loc.tag}
                    </div>
                    <div className="text-sm font-semibold text-white mt-0.5">{loc.place}</div>
                    <div className="text-xs text-slate-400 mt-0.5">{loc.dist}</div>
                  </div>
                </div>
                <div className="px-3 py-1.5 rounded-xl bg-gold-500/15 border border-gold-400/30 text-xs font-bold text-gold-300 whitespace-nowrap">
                  {loc.time}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. AVAILABLE PLOTS */}
      <section id="plots" className="py-20 md:py-24 px-4 md:px-8 bg-estate-950 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-[11px] uppercase tracking-[0.22em] text-gold-300 font-semibold">
                Live Inventory
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-semibold mt-1">
                Available Plots & Villas
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {['ALL', 'A', 'B', 'C', 'D'].map((b) => (
                <button
                  key={b}
                  onClick={() => setBlockFilter(b)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition ${
                    blockFilter === b
                      ? 'bg-gold-500 text-estate-950'
                      : 'bg-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {b === 'ALL' ? 'All Blocks' : `Block ${b}`}
                </button>
              ))}
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-1.5 rounded-xl bg-estate-900 border border-white/15 text-xs text-white focus:outline-none focus:border-gold-400"
              >
                <option value="Available">Available Only</option>
                <option value="ALL">All Statuses</option>
                <option value="Booked">Booked</option>
                <option value="Sold">Sold</option>
              </select>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {visiblePlots.map((plot) => (
              <div
                key={plot.id}
                className="p-5 rounded-2xl bg-estate-900 border border-white/10 hover:border-gold-400/50 transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-lg font-semibold text-white">
                      Plot {plot.plotNumber}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                        plot.status === 'Available'
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : plot.status === 'Booked'
                          ? 'bg-amber-500/20 text-amber-300'
                          : 'bg-rose-500/20 text-rose-300'
                      }`}
                    >
                      {plot.status}
                    </span>
                  </div>
                  <div className="text-xs text-slate-300 mt-1">
                    {plot.dimensions} • {plot.areaSqFt.toLocaleString()} sq.ft • {plot.facing}
                  </div>
                  <div className="text-xs text-gold-300 font-medium mt-2">
                    {plot.hasVilla ? plot.villaStyleLabel : 'Ready-to-Build Villa Plot'}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
                  <span className="font-serif text-lg font-bold text-white">{plot.price}</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => onEnterPlot(plot)}
                      className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-gold-500 hover:text-estate-950 text-xs font-semibold transition"
                    >
                      Inspect 3D
                    </button>
                    <a
                      href="#contact"
                      onClick={() => setForm((f) => ({ ...f, block: `Block ${plot.block}`, message: `Enquiring about Plot ${plot.plotNumber} (${plot.price}).` }))}
                      className="px-3 py-1.5 rounded-xl bg-gold-500/20 text-gold-300 hover:bg-gold-500 hover:text-estate-950 text-xs font-semibold transition"
                    >
                      Enquire
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CONTACT AND ENQUIRY */}
      <section id="contact" className="py-20 md:py-24 px-4 md:px-8 bg-estate-900 border-t border-white/10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-5">
            <span className="text-[11px] uppercase tracking-[0.22em] text-gold-300 font-semibold">
              Private Concierge
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold">
              Schedule a Private Site Tour
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Connect with our senior residential advisors for bespoke floor plans, payment schedules, or an escorted tour of Veridia Grand Estates.
            </p>
            <div className="space-y-3 pt-2 text-sm text-slate-200">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold-400" />
                <span>+1 (800) 555-0194</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gold-400" />
                <span>concierge@veridiagrand.com</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-gold-400" />
                <span>Open Daily: 9:30 AM – 7:30 PM</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleContactSubmit}
              className="p-6 md:p-8 rounded-3xl bg-estate-950 border border-gold-400/25 shadow-2xl space-y-4"
            >
              {formSent ? (
                <div className="py-10 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                  <h3 className="font-serif text-2xl text-white">Enquiry Submitted</h3>
                  <p className="text-xs text-slate-300">
                    Thank you! Our advisor will contact you shortly with your requested block brochure.
                  </p>
                </div>
              ) : (
                <>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-slate-300 mb-1.5">Full Name</label>
                      <input
                        required
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your Name"
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-gold-400"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-300 mb-1.5">Phone Number</label>
                      <input
                        required
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+1 (555) 234-5678"
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-gold-400"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-slate-300 mb-1.5">Preferred Block</label>
                    <select
                      value={form.block}
                      onChange={(e) => setForm({ ...form, block: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-estate-900 border border-white/15 text-sm text-white focus:outline-none focus:border-gold-400"
                    >
                      <option value="Block A">Block A — Sovereign Villas</option>
                      <option value="Block B">Block B — Botanical Enclave</option>
                      <option value="Block C">Block C — Heritage Courtyard</option>
                      <option value="Block D">Block D — Promenade Residences</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-slate-300 mb-1.5">Message</label>
                    <textarea
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us your preferred plot size or villa configuration..."
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-gold-400"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-gold-400 to-gold-600 text-estate-950 font-semibold text-sm hover:brightness-110 transition shadow-lg"
                  >
                    <Send className="w-4 h-4" />
                    <span>Request Callback & Brochure</span>
                  </button>
                </>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 md:px-8 bg-estate-950 border-t border-white/10 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} Veridia Grand Estates. Interactive 3D Township Experience.
      </footer>
    </div>
  );
}
