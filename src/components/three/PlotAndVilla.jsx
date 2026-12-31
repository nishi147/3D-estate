import React, { useState } from 'react';
import { Html } from '@react-three/drei';
import VillaArchitecture from './VillaArchitectures';

const STATUS_COLORS = {
  Available: '#22c55e',
  Booked: '#f59e0b',
  Sold: '#ef4444',
};

export default function PlotAndVilla({ plot, isSelected, onSelectPlot }) {
  const [hovered, setHovered] = useState(false);
  const statusColor = STATUS_COLORS[plot.status] || '#22c55e';
  const showHighlight = isSelected || hovered;

  return (
    <group
      position={plot.position}
      rotation={[0, plot.rotationY, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onSelectPlot(plot);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
    >
      {/* Plot Landscaped Lawn Pad */}
      <mesh position={[0, 0.08, 0]} receiveShadow>
        <boxGeometry args={[plot.width - 0.5, 0.12, plot.depth - 0.5]} />
        <meshStandardMaterial
          color={isSelected ? '#7ab86c' : hovered ? '#6ca35f' : '#4e8444'}
          roughness={0.88}
        />
      </mesh>

      {/* Subtle Selection / Hover Highlight Curb */}
      {showHighlight && (
        <mesh position={[0, 0.22, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry
            args={[
              Math.min(plot.width, plot.depth) * 0.48,
              Math.min(plot.width, plot.depth) * 0.53,
              4,
            ]}
          />
          <meshBasicMaterial color={isSelected ? '#facc15' : statusColor} transparent opacity={0.9} />
        </mesh>
      )}

      {/* Status Beacon Pillar at Front-Left Corner */}
      <mesh position={[-plot.width / 2 + 1.0, 0.58, plot.depth / 2 - 1.0]} castShadow>
        <boxGeometry args={[0.42, 0.95, 0.42]} />
        <meshStandardMaterial color="#d9d1c3" roughness={0.6} />
      </mesh>
      <mesh position={[-plot.width / 2 + 1.0, 1.15, plot.depth / 2 - 1.0]}>
        <sphereGeometry args={[0.22, 10, 10]} />
        <meshStandardMaterial color={statusColor} emissive={statusColor} emissiveIntensity={1.15} />
      </mesh>

      {/* Constructed Luxury Villa or Ready-to-Build Plinth */}
      {plot.hasVilla ? (
        <VillaArchitecture plot={plot} />
      ) : (
        <group>
          <mesh position={[0, 0.18, -0.5]} receiveShadow>
            <boxGeometry args={[9.2, 0.08, 11.0]} />
            <meshStandardMaterial color="#d2c7b4" roughness={0.85} />
          </mesh>
          <mesh position={[0, 0.55, plot.depth / 2 - 1.4]} castShadow>
            <boxGeometry args={[2.2, 0.85, 0.18]} />
            <meshStandardMaterial color="#272c33" roughness={0.5} />
          </mesh>
        </group>
      )}

      {/* Floating Plot Tag on Hover or Selection */}
      {showHighlight && (
        <Html position={[0, plot.hasVilla ? 9.8 : 3.2, 0]} center distanceFactor={55}>
          <div className="pointer-events-none px-3 py-1.5 rounded-full bg-estate-950/92 border border-gold-400/75 shadow-xl backdrop-blur-md whitespace-nowrap flex items-center gap-2">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: statusColor }} />
            <span className="text-[11px] font-semibold tracking-wider text-white">
              Plot {plot.plotNumber}
            </span>
            {plot.hasVilla && (
              <span className="text-[10px] text-slate-300 hidden sm:inline">
                • {plot.villaStyleLabel}
              </span>
            )}
            <span className="text-[10px] text-gold-300 font-semibold">{plot.status}</span>
          </div>
        </Html>
      )}
    </group>
  );
}
