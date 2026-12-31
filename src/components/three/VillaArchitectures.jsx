import React, { useMemo } from 'react';
import { createWoodSlatTexture, createStuccoTexture } from '../../utils/proceduralTextures';

function GlassBalcony({ width, position = [0, 4.1, 4.4] }) {
  return (
    <group position={position}>
      {/* Tempered glass balustrade */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[width, 0.95, 0.06]} />
        <meshPhysicalMaterial
          color="#a8d8f0"
          transparent
          opacity={0.45}
          roughness={0.05}
          metalness={0.1}
          clearcoat={1}
        />
      </mesh>
      {/* Top bronze handrail */}
      <mesh position={[0, 1.0, 0]}>
        <boxGeometry args={[width + 0.08, 0.06, 0.1]} />
        <meshStandardMaterial color="#2c3238" metalness={0.8} roughness={0.25} />
      </mesh>
    </group>
  );
}

function SlidingGlassBay({ width, height, position, mullionColor = '#22272e' }) {
  return (
    <group position={position}>
      {/* Warm lit interior backdrop */}
      <mesh position={[0, 0, -0.18]}>
        <planeGeometry args={[width - 0.15, height - 0.15]} />
        <meshStandardMaterial
          color="#ffe6c2"
          emissive="#ffbe6b"
          emissiveIntensity={0.55}
          roughness={0.9}
        />
      </mesh>
      {/* Reflective exterior glass */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[width, height, 0.08]} />
        <meshPhysicalMaterial
          color="#7cb3d1"
          transparent
          opacity={0.62}
          metalness={0.3}
          roughness={0.06}
          clearcoat={1}
        />
      </mesh>
      {/* Center & outer mullions */}
      {[-width / 2 + 0.05, 0, width / 2 - 0.05].map((x, i) => (
        <mesh key={i} position={[x, 0, 0.02]}>
          <boxGeometry args={[0.08, height, 0.12]} />
          <meshStandardMaterial color={mullionColor} metalness={0.75} roughness={0.3} />
        </mesh>
      ))}
    </group>
  );
}

function ParkedLuxuryCar({ position = [3.6, 0.18, 6.2], color = '#1e293b' }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.48, 0]} castShadow>
        <boxGeometry args={[1.75, 0.58, 3.85]} />
        <meshPhysicalMaterial color={color} metalness={0.7} roughness={0.2} clearcoat={1} />
      </mesh>
      <mesh position={[0, 0.94, -0.15]} castShadow>
        <boxGeometry args={[1.48, 0.46, 2.05]} />
        <meshPhysicalMaterial color="#161d24" metalness={0.4} roughness={0.1} clearcoat={1} />
      </mesh>
      {[
        [-0.86, 0.25, 1.15],
        [0.86, 0.25, 1.15],
        [-0.86, 0.25, -1.15],
        [0.86, 0.25, -1.15],
      ].map((pos, idx) => (
        <mesh key={idx} position={pos} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.27, 0.27, 0.2, 10]} />
          <meshStandardMaterial color="#111418" roughness={0.8} />
        </mesh>
      ))}
    </group>
  );
}

function PlotBoundaryAndDriveway({ width, depth, trimColor, hasParkedCar }) {
  const halfW = width / 2 - 0.35;
  const halfD = depth / 2 - 0.35;

  return (
    <group>
      {/* Side & Rear Low Compound Walls */}
      <mesh position={[-halfW, 0.65, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.22, 1.3, depth - 0.8]} />
        <meshStandardMaterial color="#dcd4c6" roughness={0.8} />
      </mesh>
      <mesh position={[halfW, 0.65, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.22, 1.3, depth - 0.8]} />
        <meshStandardMaterial color="#dcd4c6" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.65, -halfD]} castShadow receiveShadow>
        <boxGeometry args={[width - 0.8, 1.3, 0.22]} />
        <meshStandardMaterial color="#dcd4c6" roughness={0.8} />
      </mesh>

      {/* Front Boundary Wall (Left of driveway) */}
      <mesh position={[-halfW * 0.45, 0.6, halfD]} castShadow receiveShadow>
        <boxGeometry args={[width * 0.48, 1.2, 0.24]} />
        <meshStandardMaterial color="#d8cfc0" roughness={0.78} />
      </mesh>

      {/* Gate Pillars with Warm Sconce Lights */}
      {[1.2, 5.8].map((x, idx) => (
        <group key={idx} position={[x, 0, halfD]}>
          <mesh position={[0, 0.9, 0]} castShadow>
            <boxGeometry args={[0.48, 1.8, 0.48]} />
            <meshStandardMaterial color={trimColor} roughness={0.5} />
          </mesh>
          <mesh position={[0, 1.88, 0]}>
            <boxGeometry args={[0.32, 0.14, 0.32]} />
            <meshStandardMaterial color="#ffe4a8" emissive="#ffc46b" emissiveIntensity={1.4} />
          </mesh>
        </group>
      ))}

      {/* Modern Slatted Sliding Gate (partially open) */}
      <mesh position={[1.9, 0.8, halfD]} castShadow>
        <boxGeometry args={[2.2, 1.45, 0.08]} />
        <meshStandardMaterial color="#2b3036" metalness={0.75} roughness={0.35} />
      </mesh>

      {/* Granite Driveway */}
      <mesh position={[3.5, 0.15, halfD - 3.6]} receiveShadow>
        <boxGeometry args={[4.2, 0.05, 6.8]} />
        <meshStandardMaterial color="#4e545c" roughness={0.72} />
      </mesh>

      {/* Stepping Stone Walkway */}
      {[0, 1, 2, 3].map((step) => (
        <mesh key={step} position={[-1.4, 0.15, halfD - 1.2 - step * 1.4]} receiveShadow>
          <boxGeometry args={[1.6, 0.05, 0.85]} />
          <meshStandardMaterial color="#cbc3b4" roughness={0.75} />
        </mesh>
      ))}

      {/* Decorative Front Hedges */}
      <mesh position={[-3.6, 0.52, halfD - 1.1]} castShadow>
        <boxGeometry args={[4.6, 0.75, 0.85]} />
        <meshStandardMaterial color="#3c6e35" roughness={0.9} />
      </mesh>
      <mesh position={[-5.4, 0.55, 2.5]} castShadow>
        <boxGeometry args={[0.9, 0.8, 5.4]} />
        <meshStandardMaterial color="#437a3b" roughness={0.9} />
      </mesh>

      {hasParkedCar && <ParkedLuxuryCar position={[3.5, 0.18, halfD - 2.6]} color="#26313d" />}
    </group>
  );
}

export default function VillaArchitecture({ plot }) {
  const woodTex = useMemo(() => createWoodSlatTexture(), []);
  const stuccoTex = useMemo(() => createStuccoTexture(), []);
  const { primary, secondary, trim, wood } = plot.palette;

  const renderVillaBody = () => {
    switch (plot.villaStyle) {
      case 'cantileverLouvre':
        return (
          <group position={[0, 0.14, -1.6]}>
            {/* Ground Floor Plinth & Living Volume */}
            <mesh position={[0, 0.18, 0.5]} receiveShadow>
              <boxGeometry args={[10.8, 0.36, 11.4]} />
              <meshStandardMaterial color="#c9c0b0" roughness={0.75} />
            </mesh>
            <mesh position={[-0.4, 2.0, -0.5]} castShadow receiveShadow>
              <boxGeometry args={[9.6, 3.4, 9.4]} />
              <meshStandardMaterial map={stuccoTex} color={primary} roughness={0.7} />
            </mesh>
            {/* Ground Floor Sliding Glass */}
            <SlidingGlassBay width={6.2} height={2.8} position={[-1.4, 1.85, 4.22]} mullionColor={trim} />
            {/* Teak Entrance Door */}
            <mesh position={[2.8, 1.75, 4.24]} castShadow>
              <boxGeometry args={[1.4, 2.7, 0.12]} />
              <meshStandardMaterial map={woodTex} color={wood} roughness={0.65} />
            </mesh>

            {/* Cantilevered Upper Floor Frame */}
            <mesh position={[0.2, 5.2, 0.2]} castShadow receiveShadow>
              <boxGeometry args={[10.4, 3.1, 10.6]} />
              <meshStandardMaterial map={stuccoTex} color={primary} roughness={0.65} />
            </mesh>
            {/* Warm Wood Soffit Under Cantilever */}
            <mesh position={[0.2, 3.64, 4.6]}>
              <boxGeometry args={[10.0, 0.1, 1.8]} />
              <meshStandardMaterial map={woodTex} color={wood} roughness={0.7} />
            </mesh>
            {/* Upper Floor Vertical Timber Louvre Box */}
            <mesh position={[3.2, 5.2, 4.85]} castShadow>
              <boxGeometry args={[3.4, 2.9, 1.4]} />
              <meshStandardMaterial map={woodTex} color={wood} roughness={0.72} />
            </mesh>
            {/* Upper Sliding Glass & Glass Balcony */}
            <SlidingGlassBay width={5.6} height={2.5} position={[-1.6, 5.15, 5.52]} mullionColor={trim} />
            <GlassBalcony width={6.0} position={[-1.6, 3.85, 5.85]} />

            {/* Roof Fascia & Pergola */}
            <mesh position={[0.2, 6.9, 0.2]} castShadow>
              <boxGeometry args={[11.0, 0.34, 11.2]} />
              <meshStandardMaterial color={trim} metalness={0.5} roughness={0.4} />
            </mesh>
            <mesh position={[1.5, 7.25, 1.2]} castShadow>
              <boxGeometry args={[5.5, 0.18, 4.5]} />
              <meshStandardMaterial color={trim} metalness={0.6} roughness={0.35} />
            </mesh>
          </group>
        );

      case 'grandPortico':
        return (
          <group position={[0, 0.14, -1.6]}>
            {/* Stepped Granite Porch */}
            <mesh position={[0, 0.2, 1.0]} receiveShadow>
              <boxGeometry args={[11.2, 0.4, 12.0]} />
              <meshStandardMaterial color="#8f8980" roughness={0.68} />
            </mesh>
            {/* Left & Right Marble/Travertine Wings */}
            <mesh position={[-3.3, 3.5, -0.5]} castShadow receiveShadow>
              <boxGeometry args={[3.8, 6.6, 9.6]} />
              <meshStandardMaterial map={stuccoTex} color={primary} roughness={0.68} />
            </mesh>
            <mesh position={[3.3, 3.5, -0.5]} castShadow receiveShadow>
              <boxGeometry args={[3.8, 6.6, 9.6]} />
              <meshStandardMaterial map={stuccoTex} color={primary} roughness={0.68} />
            </mesh>
            {/* Double-Height Center Portico Frame */}
            <mesh position={[0, 3.7, -0.6]} castShadow receiveShadow>
              <boxGeometry args={[4.2, 7.0, 8.8]} />
              <meshStandardMaterial color={secondary} roughness={0.6} />
            </mesh>
            {/* Dark Bronze Portico Rim */}
            <mesh position={[0, 6.95, 3.9]} castShadow>
              <boxGeometry args={[4.8, 0.45, 1.2]} />
              <meshStandardMaterial color={trim} metalness={0.6} roughness={0.35} />
            </mesh>
            {/* Projecting Carport Canopy */}
            <mesh position={[0, 3.35, 5.2]} castShadow>
              <boxGeometry args={[4.6, 0.24, 3.2]} />
              <meshStandardMaterial color={trim} metalness={0.7} roughness={0.3} />
            </mesh>
            {/* Portico Glass & Balconies */}
            <SlidingGlassBay width={3.4} height={2.8} position={[0, 1.85, 3.85]} mullionColor={trim} />
            <SlidingGlassBay width={3.4} height={2.4} position={[0, 5.1, 3.85]} mullionColor={trim} />
            <GlassBalcony width={3.6} position={[0, 3.7, 4.35]} />
            <SlidingGlassBay width={2.4} height={2.3} position={[-3.3, 5.0, 4.32]} mullionColor={trim} />
            <SlidingGlassBay width={2.4} height={2.3} position={[3.3, 5.0, 4.32]} mullionColor={trim} />
          </group>
        );

      case 'courtyardPool':
        return (
          <group position={[0, 0.14, -1.5]}>
            {/* Left & Right Wings */}
            <mesh position={[-3.0, 1.9, -0.4]} castShadow receiveShadow>
              <boxGeometry args={[4.2, 3.8, 10.2]} />
              <meshStandardMaterial map={stuccoTex} color={primary} roughness={0.68} />
            </mesh>
            <mesh position={[3.0, 1.9, -0.8]} castShadow receiveShadow>
              <boxGeometry args={[4.0, 3.8, 9.4]} />
              <meshStandardMaterial map={stuccoTex} color={secondary} roughness={0.68} />
            </mesh>
            {/* Upper Bridge Suite */}
            <mesh position={[0, 5.0, -2.4]} castShadow receiveShadow>
              <boxGeometry args={[10.2, 2.8, 6.2]} />
              <meshStandardMaterial map={stuccoTex} color={primary} roughness={0.65} />
            </mesh>
            {/* Timber Pergola over Courtyard */}
            {[-1.2, -0.4, 0.4, 1.2, 2.0].map((zOff, i) => (
              <mesh key={i} position={[0, 3.85, 2.2 + zOff]} castShadow>
                <boxGeometry args={[4.4, 0.16, 0.16]} />
                <meshStandardMaterial map={woodTex} color={wood} roughness={0.75} />
              </mesh>
            ))}
            {/* Courtyard Plunge Pool */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.12, 2.8]}>
              <planeGeometry args={[3.4, 3.6]} />
              <meshPhysicalMaterial color="#1eaad6" roughness={0.06} clearcoat={1} />
            </mesh>
            <SlidingGlassBay width={6.8} height={2.2} position={[0, 5.0, 0.74]} mullionColor={trim} />
            <GlassBalcony width={7.0} position={[0, 3.8, 1.1]} />
          </group>
        );

      case 'terracePavilion':
        return (
          <group position={[0, 0.14, -1.5]}>
            {/* Ground Tier */}
            <mesh position={[0, 1.8, 0]} castShadow receiveShadow>
              <boxGeometry args={[10.4, 3.6, 10.2]} />
              <meshStandardMaterial map={stuccoTex} color={primary} roughness={0.7} />
            </mesh>
            {/* Second Tier (Stepped back with wrap-around terrace) */}
            <mesh position={[-0.6, 4.9, -1.0]} castShadow receiveShadow>
              <boxGeometry args={[8.6, 2.8, 7.8]} />
              <meshStandardMaterial map={stuccoTex} color={secondary} roughness={0.66} />
            </mesh>
            {/* Third Tier Sky Pavilion */}
            <mesh position={[-1.4, 7.2, -2.0]} castShadow receiveShadow>
              <boxGeometry args={[5.2, 2.0, 4.8]} />
              <meshStandardMaterial color={trim} roughness={0.5} />
            </mesh>
            <mesh position={[-1.4, 8.3, -2.0]} castShadow>
              <boxGeometry args={[6.0, 0.24, 5.6]} />
              <meshStandardMaterial map={woodTex} color={wood} roughness={0.7} />
            </mesh>
            <SlidingGlassBay width={7.6} height={2.7} position={[0, 1.85, 5.12]} mullionColor={trim} />
            <SlidingGlassBay width={6.2} height={2.3} position={[-0.6, 4.9, 2.92]} mullionColor={trim} />
            <GlassBalcony width={9.6} position={[0, 3.85, 4.8]} />
          </group>
        );

      case 'slopedContemporary':
      default:
        return (
          <group position={[0, 0.14, -1.5]}>
            {/* Ground Stone-Clad Base */}
            <mesh position={[0, 1.8, 0]} castShadow receiveShadow>
              <boxGeometry args={[10.2, 3.6, 10.0]} />
              <meshStandardMaterial map={stuccoTex} color={primary} roughness={0.72} />
            </mesh>
            {/* Upper Floor */}
            <mesh position={[0, 4.8, -0.6]} castShadow receiveShadow>
              <boxGeometry args={[8.8, 2.6, 8.4]} />
              <meshStandardMaterial map={stuccoTex} color={secondary} roughness={0.68} />
            </mesh>
            {/* Contemporary Hip/Pyramid Dark Slate Roof with Deep Overhang */}
            <mesh position={[0, 7.1, -0.6]} rotation={[0, Math.PI / 4, 0]} castShadow>
              <coneGeometry args={[7.4, 2.2, 4]} />
              <meshStandardMaterial color="#343b42" roughness={0.65} />
            </mesh>
            {/* Deep Verandah Wood Soffit */}
            <mesh position={[0, 3.65, 4.2]} castShadow>
              <boxGeometry args={[9.8, 0.24, 2.4]} />
              <meshStandardMaterial map={woodTex} color={wood} roughness={0.72} />
            </mesh>
            <SlidingGlassBay width={6.4} height={2.7} position={[0, 1.8, 5.02]} mullionColor={trim} />
            <SlidingGlassBay width={5.8} height={2.1} position={[0, 4.8, 3.62]} mullionColor={trim} />
            <GlassBalcony width={6.2} position={[0, 3.8, 4.2]} />
          </group>
        );
    }
  };

  return (
    <group>
      <PlotBoundaryAndDriveway
        width={plot.width}
        depth={plot.depth}
        trimColor={trim}
        hasParkedCar={plot.hasParkedCar}
      />
      {renderVillaBody()}
    </group>
  );
}
