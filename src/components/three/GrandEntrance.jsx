import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';

export default function GrandEntrance({ gatesOpen }) {
  const leftGateRef = useRef();
  const rightGateRef = useRef();
  const fountainJetRef = useRef();

  useFrame((state, delta) => {
    // Smoothly swing entrance gates open when user enters township
    const targetLeft = gatesOpen ? -Math.PI * 0.46 : 0;
    const targetRight = gatesOpen ? Math.PI * 0.46 : 0;

    if (leftGateRef.current) {
      leftGateRef.current.rotation.y += (targetLeft - leftGateRef.current.rotation.y) * Math.min(1, delta * 3.2);
    }
    if (rightGateRef.current) {
      rightGateRef.current.rotation.y += (targetRight - rightGateRef.current.rotation.y) * Math.min(1, delta * 3.2);
    }
    if (fountainJetRef.current) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 4.5) * 0.14;
      fountainJetRef.current.scale.set(1, pulse, 1);
    }
  });

  return (
    <group position={[0, 0, 128]}>
      {/* Central Monumental Triumphal Arch */}
      <group position={[0, 0, 0]}>
        {/* Left & Right Main Stone Piers */}
        {[-5.8, 5.8].map((x, i) => (
          <group key={i} position={[x, 0, 0]}>
            <mesh position={[0, 4.5, 0]} castShadow receiveShadow>
              <boxGeometry args={[2.6, 9, 2.8]} />
              <meshStandardMaterial color="#ece5d6" roughness={0.65} />
            </mesh>
            {/* Base plinth */}
            <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
              <boxGeometry args={[3.2, 0.9, 3.4]} />
              <meshStandardMaterial color="#cfc4b0" roughness={0.7} />
            </mesh>
            {/* Gold accent band */}
            <mesh position={[0, 7.6, 0]}>
              <boxGeometry args={[2.75, 0.28, 2.95]} />
              <meshStandardMaterial color="#cfa047" metalness={0.7} roughness={0.28} />
            </mesh>
          </group>
        ))}

        {/* Top Crown Entablature */}
        <mesh position={[0, 9.6, 0]} castShadow receiveShadow>
          <boxGeometry args={[15.2, 2.2, 3.2]} />
          <meshStandardMaterial color="#f2ece0" roughness={0.6} />
        </mesh>
        <mesh position={[0, 10.95, 0]} castShadow>
          <boxGeometry args={[16.0, 0.55, 3.7]} />
          <meshStandardMaterial color="#d8ceb9" roughness={0.65} />
        </mesh>

        {/* Project Name on Arch */}
        <Text
          position={[0, 9.6, 1.66]}
          fontSize={0.95}
          letterSpacing={0.14}
          color="#b38231"
          anchorX="center"
          anchorY="middle"
        >
          VERIDIA GRAND
        </Text>
        <Text
          position={[0, 9.6, -1.66]}
          rotation={[0, Math.PI, 0]}
          fontSize={0.95}
          letterSpacing={0.14}
          color="#b38231"
          anchorX="center"
          anchorY="middle"
        >
          VERIDIA GRAND
        </Text>

        {/* Animated Swinging Wrought-Iron & Bronze Entrance Gates */}
        {/* Left Gate Leaf (hinged at x = -4.4) */}
        <group ref={leftGateRef} position={[-4.4, 0, 0]}>
          <mesh position={[2.15, 2.1, 0]} castShadow>
            <boxGeometry args={[4.2, 3.8, 0.16]} />
            <meshStandardMaterial color="#1f252b" metalness={0.8} roughness={0.35} />
          </mesh>
          <mesh position={[2.15, 2.1, 0]}>
            <boxGeometry args={[3.9, 0.14, 0.22]} />
            <meshStandardMaterial color="#cfa047" metalness={0.85} roughness={0.25} />
          </mesh>
        </group>

        {/* Right Gate Leaf (hinged at x = +4.4) */}
        <group ref={rightGateRef} position={[4.4, 0, 0]}>
          <mesh position={[-2.15, 2.1, 0]} castShadow>
            <boxGeometry args={[4.2, 3.8, 0.16]} />
            <meshStandardMaterial color="#1f252b" metalness={0.8} roughness={0.35} />
          </mesh>
          <mesh position={[-2.15, 2.1, 0]}>
            <boxGeometry args={[3.9, 0.14, 0.22]} />
            <meshStandardMaterial color="#cfa047" metalness={0.85} roughness={0.25} />
          </mesh>
        </group>
      </group>

      {/* Twin Flanking Architectural Pavilions */}
      {[-15.5, 15.5].map((x, idx) => (
        <group key={idx} position={[x, 0, 0.5]}>
          <mesh position={[0, 2.8, 0]} castShadow receiveShadow>
            <boxGeometry args={[5.5, 5.6, 4.2]} />
            <meshStandardMaterial color="#ebe4d4" roughness={0.65} />
          </mesh>
          <mesh position={[0, 5.85, 0]} castShadow>
            <boxGeometry args={[6.4, 0.55, 4.9]} />
            <meshStandardMaterial color="#3c434a" roughness={0.5} />
          </mesh>
          {/* Warm interior glow window */}
          <mesh position={[0, 2.6, 2.12]}>
            <planeGeometry args={[3.2, 2.8]} />
            <meshStandardMaterial color="#ffdca8" emissive="#ffb85c" emissiveIntensity={0.45} roughness={0.2} />
          </mesh>
        </group>
      ))}

      {/* Security Cabin (West Side Inside Gate) */}
      <group position={[-10.2, 0, -5.5]}>
        <mesh position={[0, 1.5, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.6, 3.0, 2.8]} />
          <meshStandardMaterial color="#2f363d" roughness={0.55} />
        </mesh>
        <mesh position={[0, 3.15, 0]} castShadow>
          <boxGeometry args={[4.2, 0.35, 3.4]} />
          <meshStandardMaterial color="#cfa047" metalness={0.6} roughness={0.35} />
        </mesh>
        {/* Glass booth window */}
        <mesh position={[1.82, 1.65, 0]}>
          <boxGeometry args={[0.08, 1.4, 2.0]} />
          <meshPhysicalMaterial color="#9ad0ec" transmission={0.55} roughness={0.1} metalness={0.1} />
        </mesh>
      </group>

      {/* Roundabout Water Fountain Feature (Inside Entrance Plaza at Z = 114) */}
      <group position={[0, 0, -14]}>
        {/* Outer stone basin */}
        <mesh position={[0, 0.35, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[5.4, 5.8, 0.7, 32]} />
          <meshStandardMaterial color="#e3dccb" roughness={0.6} />
        </mesh>
        {/* Mirror water surface */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.68, 0]}>
          <circleGeometry args={[4.9, 32]} />
          <meshPhysicalMaterial color="#2c8eb5" roughness={0.08} metalness={0.1} clearcoat={1} />
        </mesh>
        {/* Center sculpture */}
        <mesh position={[0, 1.25, 0]} castShadow>
          <cylinderGeometry args={[0.8, 1.4, 1.6, 16]} />
          <meshStandardMaterial color="#d4cbb8" roughness={0.5} />
        </mesh>
        {/* Animated water jet */}
        <mesh ref={fountainJetRef} position={[0, 2.8, 0]}>
          <coneGeometry args={[0.65, 2.3, 16]} />
          <meshStandardMaterial color="#c9f0ff" transparent opacity={0.72} roughness={0.1} />
        </mesh>
      </group>
    </group>
  );
}
