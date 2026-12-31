import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

export default function TownshipAmenities({ onSelectAmenity }) {
  const poolWaterRef = useRef();
  const lakeWaterRef = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (poolWaterRef.current) {
      poolWaterRef.current.position.y = 0.28 + Math.sin(t * 2.2) * 0.025;
    }
    if (lakeWaterRef.current) {
      lakeWaterRef.current.position.y = 0.14 + Math.sin(t * 1.4) * 0.02;
    }
  });

  return (
    <group>
      {/* 1. CENTRAL EMERALD PARK & SERENITY LAKE (X: -26..26, Z: -26..26) */}
      <group
        position={[0, 0, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectAmenity?.('central-park');
        }}
      >
        {/* Park lush turf */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.06, 0]} receiveShadow>
          <planeGeometry args={[52, 52]} />
          <meshStandardMaterial color="#498341" roughness={0.9} />
        </mesh>

        {/* Walking & Jogging Track Loop around Central Park */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.08, 0]} receiveShadow>
          <ringGeometry args={[21.5, 24.5, 48]} />
          <meshStandardMaterial color="#b55d47" roughness={0.85} />
        </mesh>

        {/* Serenity Mirror Lake */}
        <mesh ref={lakeWaterRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.14, 0]}>
          <circleGeometry args={[12.5, 36]} />
          <meshPhysicalMaterial
            color="#207d9c"
            roughness={0.06}
            metalness={0.12}
            clearcoat={1}
            clearcoatRoughness={0.06}
          />
        </mesh>
        {/* Lake stone rim */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.11, 0]}>
          <ringGeometry args={[12.3, 13.4, 36]} />
          <meshStandardMaterial color="#cfc5b4" roughness={0.75} />
        </mesh>

        {/* Timber Boardwalk Bridge across Lake */}
        <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
          <boxGeometry args={[27, 0.25, 2.8]} />
          <meshStandardMaterial color="#7d5233" roughness={0.8} />
        </mesh>
        {/* Bridge railings */}
        <mesh position={[0, 1.05, 1.3]} castShadow>
          <boxGeometry args={[27, 0.12, 0.12]} />
          <meshStandardMaterial color="#5c3b24" roughness={0.75} />
        </mesh>
        <mesh position={[0, 1.05, -1.3]} castShadow>
          <boxGeometry args={[27, 0.12, 0.12]} />
          <meshStandardMaterial color="#5c3b24" roughness={0.75} />
        </mesh>

        {/* Modern Park Benches along Jogging Track */}
        {[
          [-20, 0, Math.PI / 2],
          [20, 0, -Math.PI / 2],
          [0, 20, Math.PI],
          [0, -20, 0],
        ].map(([bx, bz, brot], idx) => (
          <group key={`bench-${idx}`} position={[bx, 0.15, bz]} rotation={[0, brot, 0]}>
            <mesh position={[0, 0.35, 0]} castShadow>
              <boxGeometry args={[2.2, 0.12, 0.65]} />
              <meshStandardMaterial color="#8c5a38" roughness={0.75} />
            </mesh>
            <mesh position={[0, 0.68, -0.26]} castShadow>
              <boxGeometry args={[2.2, 0.52, 0.1]} />
              <meshStandardMaterial color="#8c5a38" roughness={0.75} />
            </mesh>
            {[-0.85, 0.85].map((lx, li) => (
              <mesh key={li} position={[lx, 0.18, 0]}>
                <boxGeometry args={[0.1, 0.36, 0.6]} />
                <meshStandardMaterial color="#272c33" metalness={0.7} />
              </mesh>
            ))}
          </group>
        ))}
      </group>

      {/* 2. AURELIA CLUBHOUSE & INFINITY SWIMMING POOL (Z: -44 to -88) */}
      <group
        position={[0, 0, -64]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectAmenity?.('clubhouse');
        }}
      >
        {/* Resort Stone Deck */}
        <mesh position={[0, 0.12, 0]} receiveShadow>
          <boxGeometry args={[48, 0.24, 42]} />
          <meshStandardMaterial color="#dcd3c2" roughness={0.75} />
        </mesh>

        {/* Main Clubhouse Pavilion */}
        <mesh position={[0, 3.2, -9]} castShadow receiveShadow>
          <boxGeometry args={[26, 6.2, 12]} />
          <meshStandardMaterial color="#f2eadc" roughness={0.6} />
        </mesh>
        {/* Upper Sky Lounge Volume */}
        <mesh position={[-3, 7.6, -10]} castShadow receiveShadow>
          <boxGeometry args={[16, 3.2, 9.5]} />
          <meshStandardMaterial color="#e8decb" roughness={0.62} />
        </mesh>
        {/* Cantilevered Dark Bronze Roofs */}
        <mesh position={[0, 6.45, -7.8]} castShadow>
          <boxGeometry args={[29, 0.45, 15.5]} />
          <meshStandardMaterial color="#2a3037" metalness={0.5} roughness={0.4} />
        </mesh>
        <mesh position={[-3, 9.4, -10]} castShadow>
          <boxGeometry args={[18.5, 0.4, 11.5]} />
          <meshStandardMaterial color="#2a3037" metalness={0.5} roughness={0.4} />
        </mesh>
        {/* Expansive Clubhouse Glass Facade */}
        <mesh position={[0, 3.2, -2.92]}>
          <boxGeometry args={[22, 4.8, 0.15]} />
          <meshPhysicalMaterial color="#87cbe8" metalness={0.2} roughness={0.08} clearcoat={1} />
        </mesh>

        {/* Infinity Swimming Pool */}
        <mesh ref={poolWaterRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.28, 8.5]}>
          <planeGeometry args={[24, 11]} />
          <meshPhysicalMaterial
            color="#1eaad6"
            roughness={0.05}
            metalness={0.1}
            clearcoat={1}
          />
        </mesh>
        {/* Pool Coping */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.25, 8.5]}>
          <planeGeometry args={[25.4, 12.4]} />
          <meshStandardMaterial color="#f0ebe0" roughness={0.55} />
        </mesh>

        {/* Poolside Cabanas & Loungers */}
        {[-9, -3, 3, 9].map((x, idx) => (
          <group key={idx} position={[x, 0.25, 16.5]}>
            <mesh position={[0, 0.25, 0]} castShadow>
              <boxGeometry args={[1.2, 0.35, 2.3]} />
              <meshStandardMaterial color="#f8f5ef" roughness={0.7} />
            </mesh>
            {/* Umbrella */}
            <mesh position={[1.1, 1.3, 0]} castShadow>
              <cylinderGeometry args={[0.06, 0.06, 2.4, 8]} />
              <meshStandardMaterial color="#594330" />
            </mesh>
            <mesh position={[1.1, 2.4, 0]} castShadow>
              <coneGeometry args={[1.45, 0.55, 8]} />
              <meshStandardMaterial color="#cfa047" roughness={0.7} />
            </mesh>
          </group>
        ))}

        {/* Clubhouse Visitor Parking Bays */}
        {[-18, -14, -10, 10, 14, 18].map((x, i) => (
          <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.25, -18]}>
            <planeGeometry args={[2.8, 5.2]} />
            <meshStandardMaterial color="#3c434d" roughness={0.85} />
          </mesh>
        ))}
      </group>

      {/* 3. CHILDREN'S PLAY AREA (Block C Southwest: X = -104, Z = 86) */}
      <group
        position={[-104, 0, 86]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectAmenity?.('kids-play');
        }}
      >
        {/* EPDM Cushioned Safety Flooring */}
        <mesh position={[0, 0.1, 0]} receiveShadow>
          <boxGeometry args={[32, 0.16, 20]} />
          <meshStandardMaterial color="#d48955" roughness={0.85} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[4, 0.19, 0]}>
          <circleGeometry args={[6.5, 24]} />
          <meshStandardMaterial color="#4ca6c9" roughness={0.85} />
        </mesh>

        {/* Climbing Tower & Slide */}
        <mesh position={[4, 2.1, -1]} castShadow>
          <boxGeometry args={[3.2, 4.0, 3.2]} />
          <meshStandardMaterial color="#e05d44" roughness={0.55} />
        </mesh>
        <mesh position={[4, 4.4, -1]} castShadow>
          <coneGeometry args={[2.6, 1.4, 4]} />
          <meshStandardMaterial color="#f5b041" roughness={0.6} />
        </mesh>
        {/* Slide ramp */}
        <mesh position={[4, 1.5, 2.4]} rotation={[Math.PI / 4, 0, 0]} castShadow>
          <boxGeometry args={[1.2, 0.2, 4.5]} />
          <meshStandardMaterial color="#38bdf8" roughness={0.35} />
        </mesh>

        {/* Swing Set Frame */}
        <group position={[-7, 0, 0]}>
          <mesh position={[-2.5, 1.8, 0]} castShadow>
            <cylinderGeometry args={[0.1, 0.12, 3.6, 8]} />
            <meshStandardMaterial color="#334155" />
          </mesh>
          <mesh position={[2.5, 1.8, 0]} castShadow>
            <cylinderGeometry args={[0.1, 0.12, 3.6, 8]} />
            <meshStandardMaterial color="#334155" />
          </mesh>
          <mesh position={[0, 3.55, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.1, 0.1, 5.4, 8]} />
            <meshStandardMaterial color="#334155" />
          </mesh>
          {/* Swing seats */}
          <mesh position={[-1, 1.2, 0]}>
            <boxGeometry args={[0.8, 0.12, 0.45]} />
            <meshStandardMaterial color="#facc15" />
          </mesh>
          <mesh position={[1, 1.2, 0]}>
            <boxGeometry args={[0.8, 0.12, 0.45]} />
            <meshStandardMaterial color="#facc15" />
          </mesh>
        </group>
      </group>

      {/* 4. COMMERCIAL HIGH-STREET & PARKING PLAZA (Block D Southeast: X = 104, Z = 86) */}
      <group
        position={[104, 0, 86]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectAmenity?.('commercial');
        }}
      >
        {/* Paver Forecourt */}
        <mesh position={[0, 0.1, 0]} receiveShadow>
          <boxGeometry args={[34, 0.18, 22]} />
          <meshStandardMaterial color="#c9c0b1" roughness={0.78} />
        </mesh>

        {/* Boutique Commercial Building 1 (Café & Bakery) */}
        <group position={[-7, 0.2, -3.5]}>
          <mesh position={[0, 3.2, 0]} castShadow receiveShadow>
            <boxGeometry args={[12, 6.4, 8.5]} />
            <meshStandardMaterial color="#e8dfd1" roughness={0.65} />
          </mesh>
          <mesh position={[0, 6.6, 0]} castShadow>
            <boxGeometry args={[13.2, 0.5, 9.5]} />
            <meshStandardMaterial color="#2c333a" roughness={0.45} />
          </mesh>
          <mesh position={[0, 2.2, 4.3]}>
            <boxGeometry args={[10, 3.4, 0.12]} />
            <meshPhysicalMaterial color="#93d0ea" roughness={0.1} clearcoat={1} />
          </mesh>
        </group>

        {/* Boutique Commercial Building 2 (Organic Grocer & Wellness) */}
        <group position={[8, 0.2, -3.5]}>
          <mesh position={[0, 3.8, 0]} castShadow receiveShadow>
            <boxGeometry args={[12, 7.6, 8.5]} />
            <meshStandardMaterial color="#dfd4c3" roughness={0.65} />
          </mesh>
          <mesh position={[0, 7.8, 0]} castShadow>
            <boxGeometry args={[13.0, 0.5, 9.5]} />
            <meshStandardMaterial color="#cfa047" metalness={0.5} roughness={0.35} />
          </mesh>
          <mesh position={[0, 2.4, 4.3]}>
            <boxGeometry args={[10, 3.6, 0.12]} />
            <meshPhysicalMaterial color="#93d0ea" roughness={0.1} clearcoat={1} />
          </mesh>
        </group>

        {/* Visitor Parking Spaces (Front Row) */}
        {[-12, -8, -4, 0, 4, 8, 12].map((x, i) => (
          <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.21, 6.8]}>
            <planeGeometry args={[2.8, 5.2]} />
            <meshStandardMaterial color="#383e47" roughness={0.85} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
