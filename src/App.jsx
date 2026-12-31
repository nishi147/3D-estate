import React, { useState, useCallback, useEffect } from 'react';
import { ArrowRight, Sparkles, ShieldCheck, Trees, ChevronDown } from 'lucide-react';
import TownshipScene from './components/three/TownshipScene';
import TopNavbar from './components/ui/TopNavbar';
import FloatingControls from './components/ui/FloatingControls';
import PlotDetailsPanel from './components/ui/PlotDetailsPanel';
import { AmenitiesDrawer, AvailablePlotsDrawer, EnquiryModal } from './components/ui/ModalsAndDrawers';
import LandingWebsite from './components/landing/LandingWebsite';
import { AMENITIES_DATA, BLOCK_INFO, CAMERA_PRESETS } from './data/townshipData';

export default function App() {
  const [isEntered, setIsEntered] = useState(false);
  const [gatesOpen, setGatesOpen] = useState(false);
  const [activeBlock, setActiveBlock] = useState(null);
  const [selectedPlot, setSelectedPlot] = useState(null);
  const [autoOrbit, setAutoOrbit] = useState(false);
  const [activeNav, setActiveNav] = useState('explore');
  const [showAmenities, setShowAmenities] = useState(false);
  const [showPlotsList, setShowPlotsList] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryPlot, setEnquiryPlot] = useState(null);

  const [cameraGoal, setCameraGoal] = useState({
    pos: CAMERA_PRESETS.introAerial.pos,
    target: CAMERA_PRESETS.introAerial.target,
    duration: 0.1,
    nonce: 0,
  });

  // Manage body scroll locking between Mode 1 (scrollable) and Mode 2 (immersive 3D)
  useEffect(() => {
    if (isEntered) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
      document.documentElement.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
      document.documentElement.style.overflow = 'auto';
    };
  }, [isEntered]);

  const flyTo = useCallback((goal) => {
    setAutoOrbit(false);
    setCameraGoal({ ...goal, nonce: Date.now() + Math.random() });
  }, []);

  const handleEnterTownship = () => {
    setGatesOpen(true);
    setIsEntered(true);
    setActiveNav('explore');
    flyTo({
      sequence: [
        { pos: CAMERA_PRESETS.gateApproach.pos, target: CAMERA_PRESETS.gateApproach.target, duration: 1.5, ease: 'power2.inOut' },
        { pos: [0, 7.5, 92], target: [0, 3, 0], duration: 1.6, ease: 'power1.inOut' },
        { pos: CAMERA_PRESETS.townshipAerial.pos, target: CAMERA_PRESETS.townshipAerial.target, duration: 1.8, ease: 'power2.out' },
      ],
    });
  };

  const handleExitExploration = () => {
    setIsEntered(false);
    setGatesOpen(false);
    setActiveBlock(null);
    setSelectedPlot(null);
    setShowAmenities(false);
    setShowPlotsList(false);
    setAutoOrbit(false);
    flyTo({
      pos: CAMERA_PRESETS.introAerial.pos,
      target: CAMERA_PRESETS.introAerial.target,
      duration: 0.8,
    });
  };

  const handleSelectBlock = (blockId) => {
    const b = BLOCK_INFO[blockId];
    if (!b) return;
    if (!isEntered) {
      setIsEntered(true);
      setGatesOpen(true);
    }
    setActiveBlock(blockId);
    setSelectedPlot(null);
    setShowAmenities(false);
    setShowPlotsList(false);
    flyTo({ pos: b.cameraPos, target: b.cameraTarget, duration: 1.6 });
  };

  const handleBackToTownship = () => {
    setActiveBlock(null);
    setSelectedPlot(null);
    flyTo({
      pos: CAMERA_PRESETS.townshipAerial.pos,
      target: CAMERA_PRESETS.townshipAerial.target,
      duration: 1.6,
    });
  };

  const handleSelectPlot = (plot) => {
    setSelectedPlot(plot);
    if (!plot) return;
    if (!isEntered) {
      setIsEntered(true);
      setGatesOpen(true);
    }
    setShowAmenities(false);
    setShowPlotsList(false);
    setActiveBlock(plot.block);
    const [px, , pz] = plot.position;
    flyTo({
      pos: [px + 22, 18, pz + 24],
      target: [px, 1.5, pz],
      duration: 1.35,
    });
  };

  const handleFlyToAmenity = (amenity) => {
    setShowAmenities(false);
    setSelectedPlot(null);
    setActiveBlock(null);
    flyTo({ pos: amenity.cameraPos, target: amenity.cameraTarget, duration: 1.6 });
  };

  const handleSelectAmenityById = (id) => {
    const found = AMENITIES_DATA.find((a) => a.id === id);
    if (found) handleFlyToAmenity(found);
  };

  const handleNavAction = (navId) => {
    if (!isEntered) {
      // Mode 1: Smooth scroll to website section
      const el = document.getElementById(navId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    // Mode 2: Immersive 3D navigation
    setActiveNav(navId);
    if (navId === 'explore') {
      setShowAmenities(false);
      setShowPlotsList(false);
      handleBackToTownship();
    } else if (navId === 'masterplan') {
      setShowAmenities(false);
      setShowPlotsList(false);
      setActiveBlock(null);
      setSelectedPlot(null);
      flyTo({
        pos: CAMERA_PRESETS.masterPlanTop.pos,
        target: CAMERA_PRESETS.masterPlanTop.target,
        duration: 1.6,
      });
    } else if (navId === 'amenities') {
      setShowPlotsList(false);
      setSelectedPlot(null);
      setShowAmenities((prev) => !prev);
    } else if (navId === 'plots') {
      setShowAmenities(false);
      setSelectedPlot(null);
      setShowPlotsList((prev) => !prev);
    }
  };

  return (
    <div className={`relative w-full ${isEntered ? 'h-screen overflow-hidden' : 'min-h-screen'} bg-estate-950 font-sans`}>
      {/* Top Luxury Navigation */}
      <TopNavbar
        isEntered={isEntered}
        activeNav={activeNav}
        onNavAction={handleNavAction}
        onEnterTownship={handleEnterTownship}
        onExitExploration={handleExitExploration}
        onOpenEnquiry={() => {
          if (!isEntered) {
            const el = document.getElementById('contact');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          } else {
            setEnquiryPlot(selectedPlot);
            setEnquiryOpen(true);
          }
        }}
      />

      {/* 3D HERO / IMMERSIVE CANVAS CONTAINER */}
      <section className={isEntered ? 'fixed inset-0 z-10' : 'relative w-full h-screen overflow-hidden'}>
        <TownshipScene
          gatesOpen={gatesOpen}
          activeBlock={activeBlock}
          selectedPlot={selectedPlot}
          onSelectPlot={handleSelectPlot}
          onSelectAmenity={handleSelectAmenityById}
          cameraGoal={cameraGoal}
          autoOrbit={autoOrbit}
          enableZoom={isEntered}
        />

        {/* Mode 1: Hero Welcome Card & Scroll Cue */}
        {!isEntered && (
          <div className="absolute inset-x-0 bottom-6 md:bottom-10 z-20 flex flex-col items-center px-4 pointer-events-none">
            <div className="pointer-events-auto max-w-2xl w-full rounded-3xl bg-estate-950/78 backdrop-blur-2xl border border-gold-400/35 p-6 md:p-7 shadow-2xl text-center">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/15 border border-gold-400/30 text-[11px] uppercase tracking-[0.22em] text-gold-300 font-medium mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                48-Acre Ultra-Luxury Villa Township
              </div>
              <h1 className="font-serif text-3xl md:text-4xl font-semibold text-white tracking-tight">
                Welcome to Veridia Grand Estates
              </h1>
              <p className="text-xs md:text-sm text-slate-300 mt-2 max-w-xl mx-auto leading-relaxed">
                Step inside an interactive 3D residential sanctuary or scroll down to explore the master plan, architectural villas, amenities & available plots.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4 mt-4 text-[11px] text-slate-300">
                <span className="flex items-center gap-1.5">
                  <Trees className="w-3.5 h-3.5 text-emerald-400" /> 65% Open Greens
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-gold-400" /> Gated 24/7 Smart Security
                </span>
              </div>

              <button
                onClick={handleEnterTownship}
                className="mt-5 inline-flex items-center gap-2.5 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-gold-300 via-gold-500 to-gold-600 text-estate-950 font-semibold text-sm tracking-wider uppercase shadow-xl hover:brightness-110 active:scale-[0.98] transition"
              >
                <span>ENTER TOWNSHIP</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <a
              href="#about"
              className="pointer-events-auto mt-3 flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-white/80 hover:text-gold-300 transition"
            >
              <span>Scroll to Explore</span>
              <ChevronDown className="w-4 h-4 animate-bounce" />
            </a>
          </div>
        )}
      </section>

      {/* MODE 1: NORMAL SCROLLABLE WEBSITE SECTIONS (BELOW HERO) */}
      {!isEntered && (
        <LandingWebsite
          onEnterTownship={handleEnterTownship}
          onEnterBlock={handleSelectBlock}
          onEnterPlot={handleSelectPlot}
        />
      )}

      {/* MODE 2: IMMERSIVE 3D HUD & PANELS */}
      {isEntered && (
        <>
          <FloatingControls
            isEntered={isEntered}
            activeBlock={activeBlock}
            autoOrbit={autoOrbit}
            onSelectBlock={handleSelectBlock}
            onBackToTownship={handleBackToTownship}
            onToggleAutoOrbit={() => setAutoOrbit((prev) => !prev)}
            onAerialView={() =>
              flyTo({
                pos: CAMERA_PRESETS.townshipAerial.pos,
                target: CAMERA_PRESETS.townshipAerial.target,
                duration: 1.5,
              })
            }
            onGroundView={() =>
              flyTo({
                pos: CAMERA_PRESETS.groundPark.pos,
                target: CAMERA_PRESETS.groundPark.target,
                duration: 1.6,
              })
            }
            onWalkThrough={() =>
              flyTo({
                sequence: [
                  { pos: [0, 2.4, 114], target: [0, 2.2, 40], duration: 1.5, ease: 'power2.inOut' },
                  { pos: [0, 2.4, 48], target: [0, 2.2, -10], duration: 2.2, ease: 'none' },
                  { pos: [-18, 2.5, 22], target: [4, 2.0, -4], duration: 2.0, ease: 'power2.out' },
                ],
              })
            }
            onResetCamera={() => {
              setActiveBlock(null);
              setSelectedPlot(null);
              flyTo({
                pos: CAMERA_PRESETS.townshipAerial.pos,
                target: CAMERA_PRESETS.townshipAerial.target,
                duration: 1.4,
              });
            }}
          />

          <PlotDetailsPanel
            plot={selectedPlot}
            onClose={() => setSelectedPlot(null)}
            onEnquire={(plot) => {
              setEnquiryPlot(plot);
              setEnquiryOpen(true);
            }}
          />

          <AmenitiesDrawer
            open={showAmenities}
            onClose={() => setShowAmenities(false)}
            onFlyToAmenity={handleFlyToAmenity}
          />

          <AvailablePlotsDrawer
            open={showPlotsList}
            onClose={() => setShowPlotsList(false)}
            onSelectPlot={handleSelectPlot}
          />

          <EnquiryModal
            open={enquiryOpen}
            plot={enquiryPlot}
            onClose={() => setEnquiryOpen(false)}
          />
        </>
      )}
    </div>
  );
}
