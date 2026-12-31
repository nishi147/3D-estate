import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { BLOCK_INFO } from '../../data/townshipData';

function PocketPark({ position }) {
  return (
    <group position={position}>
      {/* Lush pocket lawn */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.08, 0]} receiveShadow>
        <planeGeometry args={[28, 16]} />
        <meshStandardMaterial color="#4e8a45" roughness={0.88} />
      </mesh>
      {/* Stone gazebo */}
      <mesh position={[0, 0.2, 0]} receiveShadow>
        <cylinderGeometry args={[3.4, 3.6, 0.3, 8]} />
        <meshStandardMaterial color="#d8cfc0" roughness={0.7} />
      </mesh>
      {[0, 1, 2, 3].map((i) => {
        const a = (i * Math.PI) / 2 + Math.PI / 4;
        return (
          <mesh key={i} position={[Math.cos(a) * 2.5, 1.8, Math.sin(a) * 2.5]} castShadow>
            <cylinderGeometry args={[0.14, 0.16, 3.2, 8]} />
            <meshStandardMaterial color="#ede5d4" roughness={0.6} />
          </mesh>
        );
      })}
      <mesh position={[0, 3.7, 0]} castShadow>
        <coneGeometry args={[3.8, 1.4, 8]} />
        <meshStandardMaterial color="#6e4436" roughness={0.75} />
      </mesh>
    </group>
  );
}

export default function BlockHighlights({ activeBlock }) {
  const pulseRef = useRef();

  useFrame((state) => {
    if (pulseRef.current) {
      pulseRef.current.material.opacity = 0.45 + Math.sin(state.clock.elapsedTime * 3) * 0.25;
    }
  });

  const block = activeBlock ? BLOCK_INFO[activeBlock] : null;

  return (
    <group>
      {/* Pocket Parks inside Block A & Block B */}
      <PocketPark position={[-85, 0, -30]} />
      <PocketPark position={[85, 0, -30]} />

      {/* Active Block Boundary Highlight */}
      {block && (
        <group position={[block.bounds.x, 0.35, block.bounds.z]}>
          {/* Illuminated boundary perimeter bars */}
          <mesh ref={pulseRef} position={[0, 0, -block.bounds.depth / 2]}>
            <boxGeometry args={[block.bounds.width, 0.45, 0.9]} />
            <meshBasicMaterial color={block.accent} transparent opacity={0.75} />
          </mesh>
          <mesh position={[0, 0, block.bounds.depth / 2]}>
            <boxGeometry args={[block.bounds.width, 0.45, 0.9]} />
            <meshBasicMaterial color={block.accent} transparent opacity={0.75} />
          </mesh>
          <mesh position={[-block.bounds.width / 2, 0, 0]}>
            <boxGeometry args={[0.9, 0.45, block.bounds.depth]} />
            <meshBasicMaterial color={block.accent} transparent opacity={0.75} />
          </mesh>
          <mesh position={[block.bounds.width / 2, 0, 0]}>
            <boxGeometry args={[0.9, 0.45, block.bounds.depth]} />
            <meshBasicMaterial color={block.accent} transparent opacity={0.75} />
          </mesh>

          <Html position={[0, 14, 0]} center distanceFactor={95}>
            <div className="pointer-events-none px-4 py-1.5 rounded-full bg-estate-950/85 border border-gold-400/70 backdrop-blur-md shadow-xl whitespace-nowrap">
              <span className="text-xs font-serif tracking-wider text-gold-300 uppercase">
                {block.name}
              </span>
            </div>
          </Html>
        </group>
      )}
    </group>
  );
}
