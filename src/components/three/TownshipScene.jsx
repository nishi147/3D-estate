import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { PLOTS_DATA, CAMERA_PRESETS } from '../../data/townshipData';
import EnvironmentSetup from './EnvironmentSetup';
import RoadNetwork from './RoadNetwork';
import GrandEntrance from './GrandEntrance';
import InstancedFoliage from './InstancedFoliage';
import PlotAndVilla from './PlotAndVilla';
import BlockHighlights from './BlockHighlights';
import TownshipAmenities from './TownshipAmenities';
import LivingTraffic from './LivingTraffic';
import CameraRig from './CameraRig';

export default function TownshipScene({
  gatesOpen,
  activeBlock,
  selectedPlot,
  onSelectPlot,
  onSelectAmenity,
  cameraGoal,
  autoOrbit,
  enableZoom = true,
}) {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      gl={{
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.08,
      }}
      camera={{
        position: CAMERA_PRESETS.introAerial.pos,
        fov: 45,
        near: 0.5,
        far: 1200,
      }}
      className="w-full h-full block"
      onPointerMissed={() => onSelectPlot(null)}
    >
      <Suspense fallback={null}>
        <EnvironmentSetup />
        <RoadNetwork />
        <GrandEntrance gatesOpen={gatesOpen} />
        <InstancedFoliage />
        <TownshipAmenities onSelectAmenity={onSelectAmenity} />
        <BlockHighlights activeBlock={activeBlock} />

        {PLOTS_DATA.map((plot) => (
          <PlotAndVilla
            key={plot.id}
            plot={plot}
            isSelected={selectedPlot?.id === plot.id}
            onSelectPlot={onSelectPlot}
          />
        ))}

        <LivingTraffic />
        <CameraRig cameraGoal={cameraGoal} autoOrbit={autoOrbit} enableZoom={enableZoom} />
      </Suspense>
    </Canvas>
  );
}
