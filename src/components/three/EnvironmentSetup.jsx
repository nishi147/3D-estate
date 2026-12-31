import React from 'react';
import { Sky, Environment } from '@react-three/drei';

export default function EnvironmentSetup() {
  return (
    <>
      <color attach="background" args={['#b8d0e0']} />
      <fog attach="fog" args={['#c8dce8', 220, 560]} />

      <Sky
        distance={450000}
        sunPosition={[120, 68, 95]}
        inclination={0.48}
        azimuth={0.22}
        turbidity={4.5}
        rayleigh={1.2}
        mieCoefficient={0.004}
        mieDirectionalG={0.82}
      />

      {/* Soft sky/ground bounce light */}
      <hemisphereLight args={['#dceeff', '#485c3a', 0.65]} />
      <ambientLight intensity={0.28} color="#fff7eb" />

      {/* Warm golden-hour directional sunlight with crisp shadows */}
      <directionalLight
        position={[135, 115, 105]}
        intensity={2.15}
        color="#fff3dc"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={20}
        shadow-camera-far={420}
        shadow-camera-left={-175}
        shadow-camera-right={175}
        shadow-camera-top={175}
        shadow-camera-bottom={-175}
        shadow-bias={-0.0004}
      />

      {/* Subtle cool fill light from opposite sky */}
      <directionalLight position={[-100, 60, -90]} intensity={0.42} color="#b7d5f5" />

      {/* Procedural IBL reflections for glass, water, and car paint */}
      <Environment preset="city" environmentIntensity={0.55} />
    </>
  );
}
