import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';

function CarMesh({ color = '#1e293b' }) {
  return (
    <group>
      {/* Lower chassis */}
      <mesh position={[0, 0.44, 0]} castShadow>
        <boxGeometry args={[1.88, 0.5, 4.25]} />
        <meshPhysicalMaterial color={color} metalness={0.7} roughness={0.2} clearcoat={1} />
      </mesh>
      {/* Aerodynamic cabin */}
      <mesh position={[0, 0.9, -0.18]} castShadow>
        <boxGeometry args={[1.54, 0.46, 2.1]} />
        <meshPhysicalMaterial color="#182026" metalness={0.4} roughness={0.1} clearcoat={1} />
      </mesh>
      {/* Headlights & Taillights */}
      {[-0.62, 0.62].map((x, idx) => (
        <React.Fragment key={idx}>
          <mesh position={[x, 0.48, 2.14]}>
            <boxGeometry args={[0.36, 0.14, 0.05]} />
            <meshStandardMaterial color="#fffbe6" emissive="#fff3bf" emissiveIntensity={1.6} />
          </mesh>
          <mesh position={[x, 0.5, -2.14]}>
            <boxGeometry args={[0.38, 0.14, 0.05]} />
            <meshStandardMaterial color="#ef4444" emissive="#dc2626" emissiveIntensity={1.3} />
          </mesh>
        </React.Fragment>
      ))}
      {/* Alloy Wheels */}
      {[
        [-0.94, 0.28, 1.28],
        [0.94, 0.28, 1.28],
        [-0.94, 0.28, -1.28],
        [0.94, 0.28, -1.28],
      ].map((pos, idx) => (
        <mesh key={idx} position={pos} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.3, 0.3, 0.22, 12]} />
          <meshStandardMaterial color="#111418" roughness={0.8} />
        </mesh>
      ))}
    </group>
  );
}

function PedestrianMesh({ shirtColor = '#e2e8f0' }) {
  return (
    <group>
      {/* Torso */}
      <mesh position={[0, 1.05, 0]} castShadow>
        <capsuleGeometry args={[0.18, 0.45, 4, 8]} />
        <meshStandardMaterial color={shirtColor} roughness={0.75} />
      </mesh>
      {/* Head */}
      <mesh position={[0, 1.58, 0]} castShadow>
        <sphereGeometry args={[0.14, 10, 10]} />
        <meshStandardMaterial color="#e6b89c" roughness={0.7} />
      </mesh>
      {/* Legs */}
      <mesh position={[-0.08, 0.42, 0]} castShadow>
        <capsuleGeometry args={[0.07, 0.55, 4, 6]} />
        <meshStandardMaterial color="#1e293b" roughness={0.8} />
      </mesh>
      <mesh position={[0.08, 0.42, 0]} castShadow>
        <capsuleGeometry args={[0.07, 0.55, 4, 6]} />
        <meshStandardMaterial color="#1e293b" roughness={0.8} />
      </mesh>
    </group>
  );
}

export default function LivingTraffic() {
  const highwayCarsRef = useRef([]);
  const loopCarsRef = useRef([]);
  const pedestriansRef = useRef([]);

  const highwayConfigs = useMemo(
    () => [
      { laneZ: 148.5, dir: 1, speed: 24, offset: -180, color: '#d4d8dd' },
      { laneZ: 148.5, dir: 1, speed: 21, offset: 40, color: '#1e3a5f' },
      { laneZ: 155.5, dir: -1, speed: 26, offset: 150, color: '#7c2d12' },
      { laneZ: 155.5, dir: -1, speed: 22, offset: -70, color: '#27272a' },
    ],
    []
  );

  const loopConfigs = useMemo(
    () => [
      { progress: 0, speed: 12, color: '#f8fafc' },
      { progress: 0.35, speed: 12, color: '#cfa047' },
      { progress: 0.7, speed: 12, color: '#334155' },
    ],
    []
  );

  const pedestrianConfigs = useMemo(
    () => [
      { angle: 0, speed: 0.14, radius: 22.8, color: '#38bdf8' },
      { angle: 1.4, speed: 0.12, radius: 23.4, color: '#f43f5e' },
      { angle: 2.8, speed: -0.13, radius: 22.5, color: '#eab308' },
      { angle: 4.3, speed: 0.15, radius: 23.1, color: '#10b981' },
      { angle: 5.2, speed: -0.11, radius: 23.6, color: '#a855f7' },
    ],
    []
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    // Update Highway Cars
    highwayConfigs.forEach((cfg, i) => {
      const mesh = highwayCarsRef.current[i];
      if (!mesh) return;
      const span = 460;
      const raw = ((cfg.offset + t * cfg.speed * cfg.dir + span / 2) % span + span) % span - span / 2;
      mesh.position.set(raw, 0.06, cfg.laneZ);
      mesh.rotation.y = cfg.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
    });

    // Update Square-Loop Ring Road Cars around Central Park (X = ±33, Z = ±33)
    loopConfigs.forEach((cfg, i) => {
      const mesh = loopCarsRef.current[i];
      if (!mesh) return;
      const p = (cfg.progress + (t * cfg.speed) / 264) % 1;
      const side = 33;
      let x = 0;
      let z = 0;
      let rot = 0;
      if (p < 0.25) {
        const u = p / 0.25;
        x = -side + u * (side * 2);
        z = side;
        rot = Math.PI / 2;
      } else if (p < 0.5) {
        const u = (p - 0.25) / 0.25;
        x = side;
        z = side - u * (side * 2);
        rot = Math.PI;
      } else if (p < 0.75) {
        const u = (p - 0.5) / 0.25;
        x = side - u * (side * 2);
        z = -side;
        rot = -Math.PI / 2;
      } else {
        const u = (p - 0.75) / 0.25;
        x = -side;
        z = -side + u * (side * 2);
        rot = 0;
      }
      mesh.position.set(x, 0.06, z);
      mesh.rotation.y = rot;
    });

    // Update Central Park Joggers & Walkers
    pedestrianConfigs.forEach((cfg, i) => {
      const mesh = pedestriansRef.current[i];
      if (!mesh) return;
      const a = cfg.angle + t * cfg.speed;
      const x = Math.cos(a) * cfg.radius;
      const z = Math.sin(a) * cfg.radius;
      const bob = Math.abs(Math.sin(t * 7 + i)) * 0.07;
      mesh.position.set(x, 0.1 + bob, z);
      mesh.rotation.y = cfg.speed > 0 ? -a : -a + Math.PI;
    });
  });

  return (
    <group>
      {highwayConfigs.map((cfg, i) => (
        <group key={`hw-${i}`} ref={(el) => (highwayCarsRef.current[i] = el)}>
          <CarMesh color={cfg.color} />
        </group>
      ))}

      {loopConfigs.map((cfg, i) => (
        <group key={`lp-${i}`} ref={(el) => (loopCarsRef.current[i] = el)}>
          <CarMesh color={cfg.color} />
        </group>
      ))}

      {pedestrianConfigs.map((cfg, i) => (
        <group key={`ped-${i}`} ref={(el) => (pedestriansRef.current[i] = el)}>
          <PedestrianMesh shirtColor={cfg.color} />
        </group>
      ))}

      {/* Parked Cars at Commercial Plaza */}
      {[96, 104, 112].map((x, i) => (
        <group key={`pk-${i}`} position={[x, 0.22, 92.8]} rotation={[0, Math.PI, 0]}>
          <CarMesh color={i === 1 ? '#cfa047' : '#334155'} />
        </group>
      ))}
    </group>
  );
}
