import React, { useMemo, useRef, useLayoutEffect } from 'react';
import * as THREE from 'three';

function generateFoliageData() {
  const canopy = [];
  const palms = [];
  const flowerBeds = [];

  // Boulevard Palm Trees
  for (let z = 40; z <= 120; z += 13) {
    palms.push([-9.4, z, 1.1]);
    palms.push([9.4, z, 1.1]);
  }
  [-20, -14, 14, 20].forEach((x) => palms.push([x, 134, 1.15]));

  // Central Park & Flower Beds
  const centralParkCoords = [
    [-16, -18], [16, -18], [-18, 14], [18, 16], [-12, 20], [10, -21],
    [-21, -2], [21, -4], [-7, -15], [14, 8], [-15, 6], [6, 18],
  ];
  centralParkCoords.forEach(([x, z], i) => canopy.push([x, z, 0.95 + (i % 3) * 0.22]));

  // Flower beds around Central Park & Entrance Plaza
  [
    [-14, 114], [14, 114], [-11, 120], [11, 120],
    [-16, 0], [16, 0], [0, -17], [0, 17],
    [-85, -39], [85, -39], [-85, -21], [85, -21],
  ].forEach(([x, z], i) => {
    flowerBeds.push([x, z, i % 2 === 0 ? '#e11d48' : '#f59e0b']);
  });

  // Avenue trees
  for (let x = -132; x <= -46; x += 17) {
    canopy.push([x, -116, 1.0]);
    canopy.push([x, -8.8, 0.88]);
    canopy.push([x, 8.8, 0.88]);
    canopy.push([x, 114, 1.05]);
  }
  for (let x = 46; x <= 132; x += 17) {
    canopy.push([x, -116, 1.0]);
    canopy.push([x, -8.8, 0.88]);
    canopy.push([x, 8.8, 0.88]);
    canopy.push([x, 114, 1.05]);
  }

  // Clubhouse garden trees
  [[-30, -52], [30, -52], [-30, -76], [30, -76], [-26, -92], [26, -92]].forEach(([x, z]) =>
    canopy.push([x, z, 1.1])
  );

  // Outer perimeter forest backdrop
  for (let i = 0; i < 65; i++) {
    const angle = (i / 65) * Math.PI * 2;
    const radius = 165 + (i % 4) * 18;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    if (z > 125 && Math.abs(x) < 35) continue;
    canopy.push([x, z, 1.2 + (i % 3) * 0.3]);
  }

  return { canopy, palms, flowerBeds };
}

export default function InstancedFoliage() {
  const { canopy, palms, flowerBeds } = useMemo(() => generateFoliageData(), []);

  const trunkRef = useRef();
  const crownRef = useRef();
  const crownMidRef = useRef();
  const crownTopRef = useRef();
  const palmTrunkRef = useRef();
  const palmCrownRef = useRef();

  useLayoutEffect(() => {
    const dummy = new THREE.Object3D();

    canopy.forEach(([x, z, s], i) => {
      dummy.position.set(x, 1.9 * s, z);
      dummy.scale.set(s, s, s);
      dummy.rotation.set(0, i * 0.7, 0);
      dummy.updateMatrix();
      trunkRef.current.setMatrixAt(i, dummy.matrix);

      dummy.position.set(x, 4.1 * s, z);
      dummy.scale.set(s * 1.05, s * 0.85, s * 1.05);
      dummy.updateMatrix();
      crownRef.current.setMatrixAt(i, dummy.matrix);

      dummy.position.set(x - 0.55 * s, 4.9 * s, z + 0.4 * s);
      dummy.scale.set(s * 0.78, s * 0.72, s * 0.78);
      dummy.updateMatrix();
      crownMidRef.current.setMatrixAt(i, dummy.matrix);

      dummy.position.set(x + 0.45 * s, 5.6 * s, z - 0.35 * s);
      dummy.scale.set(s * 0.65, s * 0.65, s * 0.65);
      dummy.updateMatrix();
      crownTopRef.current.setMatrixAt(i, dummy.matrix);
    });

    palms.forEach(([x, z, s], i) => {
      dummy.position.set(x, 3.4 * s, z);
      dummy.scale.set(s, s, s);
      dummy.rotation.set(0.03, i * 1.1, 0);
      dummy.updateMatrix();
      palmTrunkRef.current.setMatrixAt(i, dummy.matrix);

      dummy.position.set(x, 6.8 * s, z);
      dummy.scale.set(s * 1.4, s * 0.55, s * 1.4);
      dummy.updateMatrix();
      palmCrownRef.current.setMatrixAt(i, dummy.matrix);
    });

    trunkRef.current.instanceMatrix.needsUpdate = true;
    crownRef.current.instanceMatrix.needsUpdate = true;
    crownMidRef.current.instanceMatrix.needsUpdate = true;
    crownTopRef.current.instanceMatrix.needsUpdate = true;
    palmTrunkRef.current.instanceMatrix.needsUpdate = true;
    palmCrownRef.current.instanceMatrix.needsUpdate = true;
  }, [canopy, palms]);

  return (
    <group>
      {/* Multi-Layered Canopy Trees */}
      <instancedMesh ref={trunkRef} args={[null, null, canopy.length]} castShadow>
        <cylinderGeometry args={[0.22, 0.36, 3.8, 7]} />
        <meshStandardMaterial color="#5c4330" roughness={0.92} />
      </instancedMesh>
      <instancedMesh ref={crownRef} args={[null, null, canopy.length]} castShadow receiveShadow>
        <dodecahedronGeometry args={[2.3, 1]} />
        <meshStandardMaterial color="#386833" roughness={0.86} />
      </instancedMesh>
      <instancedMesh ref={crownMidRef} args={[null, null, canopy.length]} castShadow>
        <dodecahedronGeometry args={[1.8, 1]} />
        <meshStandardMaterial color="#457d3e" roughness={0.84} />
      </instancedMesh>
      <instancedMesh ref={crownTopRef} args={[null, null, canopy.length]} castShadow>
        <dodecahedronGeometry args={[1.45, 1]} />
        <meshStandardMaterial color="#549149" roughness={0.82} />
      </instancedMesh>

      {/* Boulevard Palm Trees */}
      <instancedMesh ref={palmTrunkRef} args={[null, null, palms.length]} castShadow>
        <cylinderGeometry args={[0.17, 0.28, 6.8, 7]} />
        <meshStandardMaterial color="#7d644c" roughness={0.9} />
      </instancedMesh>
      <instancedMesh ref={palmCrownRef} args={[null, null, palms.length]} castShadow>
        <coneGeometry args={[2.25, 2.2, 7]} />
        <meshStandardMaterial color="#4b823f" roughness={0.78} />
      </instancedMesh>

      {/* Decorative Flower Beds */}
      {flowerBeds.map(([x, z, color], idx) => (
        <group key={`fb-${idx}`} position={[x, 0.18, z]}>
          <mesh receiveShadow>
            <cylinderGeometry args={[1.6, 1.8, 0.22, 12]} />
            <meshStandardMaterial color="#5c4033" roughness={0.9} />
          </mesh>
          <mesh position={[0, 0.2, 0]} castShadow>
            <dodecahedronGeometry args={[1.35, 1]} />
            <meshStandardMaterial color="#3d7335" roughness={0.85} />
          </mesh>
          <mesh position={[0.3, 0.42, 0.2]} castShadow>
            <dodecahedronGeometry args={[0.75, 0]} />
            <meshStandardMaterial color={color} roughness={0.7} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
