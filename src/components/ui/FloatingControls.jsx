import React from 'react';
import {
  RotateCw,
  Plane,
  Footprints,
  RotateCcw,
  Layers,
  ArrowLeft,
  Navigation,
} from 'lucide-react';
import { BLOCK_INFO } from '../../data/townshipData';

export default function FloatingControls({
  isEntered,
  activeBlock,
  autoOrbit,
  onSelectBlock,
  onBackToTownship,
  onToggleAutoOrbit,
  onAerialView,
  onGroundView,
  onWalkThrough,
  onResetCamera,
}) {
  if (!isEntered) return null;

  const blocks = ['A', 'B', 'C', 'D'];

  return (
    <>
      {/* Bottom Center: Interactive Block Navigation */}
      <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-30 pointer-events-auto flex flex-col items-center gap-2.5 max-w-[95vw]">
        {activeBlock && (
          <div className="flex items-center gap-3 px-4 py-1.5 rounded-full bg-estate-950/85 backdrop-blur-xl border border-gold-400/40 shadow-xl">
            <span className="text-xs text-gold-300 font-medium">
              {BLOCK_INFO[activeBlock].name}
            </span>
            <span className="text-white/25">|</span>
            <button
              onClick={onBackToTownship}
              className="flex items-center gap-1.5 text-xs font-semibold text-white hover:text-gold-300 transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              BACK TO TOWNSHIP
            </button>
          </div>
        )}

        <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-estate-950/80 backdrop-blur-xl border border-white/15 shadow-2xl overflow-x-auto">
          <div className="hidden sm:flex items-center gap-1.5 px-3 text-[11px] uppercase tracking-widest text-slate-400 font-medium">
            <Layers className="w-3.5 h-3.5 text-gold-400" />
            Explore Blocks
          </div>
          {blocks.map((b) => {
            const isActive = activeBlock === b;
            return (
              <button
                key={b}
                onClick={() => onSelectBlock(b)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wider transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-gold-500 text-estate-950 shadow-lg'
                    : 'text-slate-200 hover:bg-white/10 hover:text-white'
                }`}
              >
                BLOCK {b}
              </button>
            );
          })}
        </div>
      </div>

      {/* Left Floating Camera & Perspective Controls */}
      <div className="fixed left-4 md:left-6 bottom-24 md:bottom-auto md:top-1/2 md:-translate-y-1/2 z-30 pointer-events-auto flex flex-col gap-2 p-2 rounded-2xl bg-estate-950/75 backdrop-blur-xl border border-white/10 shadow-2xl">
        <button
          onClick={onToggleAutoOrbit}
          title="360° View"
          className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition ${
            autoOrbit
              ? 'bg-gold-500 text-estate-950 font-semibold'
              : 'text-slate-200 hover:bg-white/10'
          }`}
        >
          <RotateCw className={`w-4 h-4 ${autoOrbit ? 'animate-spin' : ''}`} />
          <span className="hidden md:inline">360° View</span>
        </button>

        <button
          onClick={onAerialView}
          title="Aerial View"
          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-200 hover:bg-white/10 transition"
        >
          <Plane className="w-4 h-4 text-gold-300" />
          <span className="hidden md:inline">Aerial View</span>
        </button>

        <button
          onClick={onGroundView}
          title="Ground View"
          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-200 hover:bg-white/10 transition"
        >
          <Navigation className="w-4 h-4 text-emerald-400" />
          <span className="hidden md:inline">Ground View</span>
        </button>

        <button
          onClick={onWalkThrough}
          title="Walk Through Township"
          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium bg-white/10 text-gold-300 hover:bg-gold-500 hover:text-estate-950 transition"
        >
          <Footprints className="w-4 h-4" />
          <span className="hidden md:inline">WALK THROUGH</span>
        </button>

        <div className="h-px bg-white/10 my-0.5" />

        <button
          onClick={onResetCamera}
          title="Reset Camera"
          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-300 hover:bg-white/10 hover:text-white transition"
        >
          <RotateCcw className="w-4 h-4" />
          <span className="hidden md:inline">Reset Camera</span>
        </button>
      </div>
    </>
  );
}
