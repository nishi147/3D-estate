import React, { useMemo, useRef, useLayoutEffect } from 'react';
import * as THREE from 'three';
import { createAsphaltTexture, createGrassTexture, createPaverTexture } from '../../utils/proceduralTextures';

const STREETLIGHT_POSITIONS = [
  [-7.8, 115], [7.8, 115], [-7.8, 92], [7.8, 92], [-7.8, 68], [7.8, 68], [-7.8, 44], [7.8, 44],
  [-120, -6.8], [-90, -6.8], [-60, -6.8], [60, -6.8], [90, -6.8], [120, -6.8],
  [-120, 6.8], [-90, 6.8], [-60, 6.8], [60, 6.8], [90, 6.8], [120, 6.8],
  [-140, 140], [-100, 140], [-60, 140], [-20, 140], [20, 140], [60, 140], [100, 140], [140, 140],
  [-7.5, -38], [7.5, -38], [-85, -108], [-85, -16], [85, -108], [85, -16],
  [-85, 102], [-85, 16], [85, 102], [85, 16],
];

const TRAFFIC_SIGNS = [
  { pos: [-7.5, 0, 108], rot: 0, color: '#eab308' },
  { pos: [7.5, 0, 42], rot: Math.PI, color: '#ef4444' },
  { pos: [-38, 0, 6.5], rot: Math.PI / 2, color: '#3b82f6' },
  { pos: [38, 0, -6.5], rot: -Math.PI / 2, color: '#ef4444' },
];

function ZebraCrossing({ position, rotation = 0, width = 11 }) {
  const stripes = [-4, -2.6, -1.2, 0.2, 1.6, 3.0, 4.4];
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      {stripes.map((offset, idx) => (
        <mesh key={idx} rotation={[-Math.PI / 2, 0, 0]} position={[offset, 0.068, 0]}>
          <planeGeometry args={[0.75, width * 0.28]} />
          <meshStandardMaterial color="#f1f5f9" roughness={0.75} />
        </mesh>
      ))}
    </group>
  );
}

function InstancedStreetlights() {
  const poleRef = useRef();
  const armRef = useRef();
  const lampRef = useRef();

  useLayoutEffect(() => {
    const dummy = new THREE.Object3D();
    STREETLIGHT_POSITIONS.forEach(([x, z], i) => {
      const inwardX = x > 0 ? -0.6 : 0.6;
      dummy.position.set(x, 2.9, z);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      poleRef.current.setMatrixAt(i, dummy.matrix);

      dummy.position.set(x + inwardX, 5.75, z);
      dummy.rotation.set(0, 0, x > 0 ? 0.2 : -0.2);
      dummy.updateMatrix();
      armRef.current.setMatrixAt(i, dummy.matrix);

      dummy.position.set(x + inwardX * 1.8, 5.72, z);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      lampRef.current.setMatrixAt(i, dummy.matrix);
    });
    poleRef.current.instanceMatrix.needsUpdate = true;
    armRef.current.instanceMatrix.needsUpdate = true;
    lampRef.current.instanceMatrix.needsUpdate = true;
  }, []);

  return (
    <group>
      <instancedMesh ref={poleRef} args={[null, null, STREETLIGHT_POSITIONS.length]} castShadow>
        <cylinderGeometry args={[0.09, 0.15, 5.8, 8]} />
        <meshStandardMaterial color="#1f242a" metalness={0.8} roughness={0.3} />
      </instancedMesh>
      <instancedMesh ref={armRef} args={[null, null, STREETLIGHT_POSITIONS.length]} castShadow>
        <boxGeometry args={[1.4, 0.1, 0.12]} />
        <meshStandardMaterial color="#1f242a" metalness={0.8} roughness={0.3} />
      </instancedMesh>
      <instancedMesh ref={lampRef} args={[null, null, STREETLIGHT_POSITIONS.length]}>
        <boxGeometry args={[0.55, 0.12, 0.26]} />
        <meshStandardMaterial color="#fff3cc" emissive="#ffd580" emissiveIntensity={1.8} roughness={0.2} />
      </instancedMesh>
    </group>
  );
}

export default function RoadNetwork() {
  const grassTex = useMemo(() => createGrassTexture(42), []);
  const roadTexNS = useMemo(() => createAsphaltTexture(1, 16), []);
  const roadTexEW = useMemo(() => createAsphaltTexture(1, 24), []);
  const roadTexShort = useMemo(() => createAsphaltTexture(1, 8), []);
  const paverTex = useMemo(() => createPaverTexture(12, 12), []);

  return (
    <group>
      {/* Countryside Terrain */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]} receiveShadow>
        <planeGeometry args={[900, 900]} />
        <meshStandardMaterial map={grassTex} color="#8fb57e" roughness={0.95} />
      </mesh>

      {/* Township Masterplan Base Pad */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[300, 275]} />
        <meshStandardMaterial map={grassTex} color="#a0c48b" roughness={0.9} />
      </mesh>

      {/* Perimeter Compound Wall */}
      <group>
        <mesh position={[0, 1.4, -132]} castShadow receiveShadow>
          <boxGeometry args={[292, 2.8, 0.8]} />
          <meshStandardMaterial color="#d8cfc0" roughness={0.75} />
        </mesh>
        <mesh position={[-146, 1.4, -2]} castShadow receiveShadow>
          <boxGeometry args={[0.8, 2.8, 260]} />
          <meshStandardMaterial color="#d8cfc0" roughness={0.75} />
        </mesh>
        <mesh position={[146, 1.4, -2]} castShadow receiveShadow>
          <boxGeometry args={[0.8, 2.8, 260]} />
          <meshStandardMaterial color="#d8cfc0" roughness={0.75} />
        </mesh>
        <mesh position={[-85, 1.4, 128]} castShadow receiveShadow>
          <boxGeometry args={[122, 2.8, 0.8]} />
          <meshStandardMaterial color="#d8cfc0" roughness={0.75} />
        </mesh>
        <mesh position={[85, 1.4, 128]} castShadow receiveShadow>
          <boxGeometry args={[122, 2.8, 0.8]} />
          <meshStandardMaterial color="#d8cfc0" roughness={0.75} />
        </mesh>
      </group>

      {/* External Highway (South) */}
      <mesh rotation={[-Math.PI / 2, 0, Math.PI / 2]} position={[0, 0.04, 152]} receiveShadow>
        <planeGeometry args={[18, 520]} />
        <meshStandardMaterial map={roadTexEW} roughness={0.82} />
      </mesh>

      {/* Grand South Entrance Spine Road */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 88]} receiveShadow>
        <planeGeometry args={[13, 114]} />
        <meshStandardMaterial map={roadTexNS} roughness={0.8} />
      </mesh>
      {/* Raised Pedestrian Footpaths flanking Grand Spine */}
      <mesh position={[-7.6, 0.08, 76]} receiveShadow>
        <boxGeometry args={[2.2, 0.14, 88]} />
        <meshStandardMaterial map={paverTex} color="#cfc7b8" roughness={0.82} />
      </mesh>
      <mesh position={[7.6, 0.08, 76]} receiveShadow>
        <boxGeometry args={[2.2, 0.14, 88]} />
        <meshStandardMaterial map={paverTex} color="#cfc7b8" roughness={0.82} />
      </mesh>

      {/* North Spine Connector */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, -75]} receiveShadow>
        <planeGeometry args={[11, 86]} />
        <meshStandardMaterial map={roadTexShort} roughness={0.8} />
      </mesh>

      {/* Main East-West Avenue + Footpaths */}
      <mesh rotation={[-Math.PI / 2, 0, Math.PI / 2]} position={[-88, 0.05, 0]} receiveShadow>
        <planeGeometry args={[11, 114]} />
        <meshStandardMaterial map={roadTexShort} roughness={0.8} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, Math.PI / 2]} position={[88, 0.05, 0]} receiveShadow>
        <planeGeometry args={[11, 114]} />
        <meshStandardMaterial map={roadTexShort} roughness={0.8} />
      </mesh>
      {[[-88, 6.4], [-88, -6.4], [88, 6.4], [88, -6.4]].map(([x, z], i) => (
        <mesh key={`ew-fp-${i}`} position={[x, 0.08, z]} receiveShadow>
          <boxGeometry args={[102, 0.14, 1.8]} />
          <meshStandardMaterial map={paverTex} color="#cfc7b8" roughness={0.82} />
        </mesh>
      ))}

      {/* Central Park Ring Road */}
      <mesh rotation={[-Math.PI / 2, 0, Math.PI / 2]} position={[0, 0.055, -33]} receiveShadow>
        <planeGeometry args={[9, 75]} />
        <meshStandardMaterial map={roadTexShort} roughness={0.8} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, Math.PI / 2]} position={[0, 0.055, 33]} receiveShadow>
        <planeGeometry args={[9, 75]} />
        <meshStandardMaterial map={roadTexShort} roughness={0.8} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-33, 0.055, 0]} receiveShadow>
        <planeGeometry args={[9, 75]} />
        <meshStandardMaterial map={roadTexShort} roughness={0.8} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[33, 0.055, 0]} receiveShadow>
        <planeGeometry args={[9, 75]} />
        <meshStandardMaterial map={roadTexShort} roughness={0.8} />
      </mesh>

      {/* Zebra Crossings at Key Intersections */}
      <ZebraCrossing position={[0, 0, 41]} />
      <ZebraCrossing position={[0, 0, 102]} />
      <ZebraCrossing position={[-41, 0, 0]} rotation={Math.PI / 2} />
      <ZebraCrossing position={[41, 0, 0]} rotation={Math.PI / 2} />

      {/* Block Internal Roads */}
      {[
        { pos: [-85, 0.045, -81], size: [86, 7], rot: Math.PI / 2 },
        { pos: [-85, 0.045, -49], size: [86, 7], rot: Math.PI / 2 },
        { pos: [-134, 0.045, -61], size: [7, 102], rot: 0 },
        { pos: [85, 0.045, -81], size: [86, 7], rot: Math.PI / 2 },
        { pos: [85, 0.045, -49], size: [86, 7], rot: Math.PI / 2 },
        { pos: [134, 0.045, -61], size: [7, 102], rot: 0 },
        { pos: [-85, 0.045, 42], size: [86, 7], rot: Math.PI / 2 },
        { pos: [-85, 0.045, 71], size: [86, 7], rot: Math.PI / 2 },
        { pos: [-134, 0.045, 59], size: [7, 98], rot: 0 },
        { pos: [85, 0.045, 42], size: [86, 7], rot: Math.PI / 2 },
        { pos: [85, 0.045, 71], size: [86, 7], rot: Math.PI / 2 },
        { pos: [134, 0.045, 59], size: [7, 98], rot: 0 },
      ].map((r, idx) => (
        <mesh key={idx} rotation={[-Math.PI / 2, 0, r.rot]} position={r.pos} receiveShadow>
          <planeGeometry args={r.rot === 0 ? r.size : [r.size[1], r.size[0]]} />
          <meshStandardMaterial color="#343a42" roughness={0.85} />
        </mesh>
      ))}

      {/* Grand Entrance Paver Plaza */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.06, 127]} receiveShadow>
        <circleGeometry args={[22, 48]} />
        <meshStandardMaterial map={paverTex} roughness={0.78} />
      </mesh>

      {/* Traffic Signs */}
      {TRAFFIC_SIGNS.map((s, idx) => (
        <group key={`sign-${idx}`} position={s.pos} rotation={[0, s.rot, 0]}>
          <mesh position={[0, 1.4, 0]} castShadow>
            <cylinderGeometry args={[0.05, 0.05, 2.8, 8]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.3} />
          </mesh>
          <mesh position={[0, 2.65, 0.04]} castShadow>
            <circleGeometry args={[0.38, 8]} />
            <meshStandardMaterial color={s.color} roughness={0.4} />
          </mesh>
        </group>
      ))}

      <InstancedStreetlights />
    </group>
  );
}
