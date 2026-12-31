import React, { useEffect, useRef } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import gsap from 'gsap';

export default function CameraRig({ cameraGoal, autoOrbit, enableZoom = true }) {
  const controlsRef = useRef();
  const { camera } = useThree();
  const activeTweenRef = useRef(null);

  // Explicitly enable zoomToCursor on the underlying Three.js OrbitControls instance
  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.zoomToCursor = true;
      controlsRef.current.screenSpacePanning = false;
    }
  }, []);

  useEffect(() => {
    if (!cameraGoal || !controlsRef.current) return;

    if (activeTweenRef.current) {
      activeTweenRef.current.kill();
    }

    const controls = controlsRef.current;

    if (cameraGoal.sequence) {
      const tl = gsap.timeline({
        onUpdate: () => controls.update(),
      });
      cameraGoal.sequence.forEach((step) => {
        tl.to(
          camera.position,
          {
            x: step.pos[0],
            y: step.pos[1],
            z: step.pos[2],
            duration: step.duration || 1.6,
            ease: step.ease || 'power2.inOut',
          },
          '>-0.2'
        ).to(
          controls.target,
          {
            x: step.target[0],
            y: step.target[1],
            z: step.target[2],
            duration: step.duration || 1.6,
            ease: step.ease || 'power2.inOut',
          },
          '<'
        );
      });
      activeTweenRef.current = tl;
    } else {
      const tl = gsap.timeline({
        onUpdate: () => controls.update(),
      });
      tl.to(camera.position, {
        x: cameraGoal.pos[0],
        y: cameraGoal.pos[1],
        z: cameraGoal.pos[2],
        duration: cameraGoal.duration || 1.6,
        ease: 'power3.inOut',
      }).to(
        controls.target,
        {
          x: cameraGoal.target[0],
          y: cameraGoal.target[1],
          z: cameraGoal.target[2],
          duration: cameraGoal.duration || 1.6,
          ease: 'power3.inOut',
        },
        '<'
      );
      activeTweenRef.current = tl;
    }
  }, [cameraGoal, camera]);

  // Cancel any active camera tween when user interacts (drag, pan, or wheel zoom)
  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    const onStart = () => {
      if (activeTweenRef.current) {
        activeTweenRef.current.kill();
        activeTweenRef.current = null;
      }
    };
    controls.addEventListener('start', onStart);
    return () => controls.removeEventListener('start', onStart);
  }, []);

  useFrame(() => {
    if (controlsRef.current) {
      controlsRef.current.update();
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.07}
      enableZoom={enableZoom}
      zoomSpeed={1.1}
      zoomToCursor
      enableRotate
      rotateSpeed={0.68}
      enablePan
      panSpeed={0.85}
      screenSpacePanning={false}
      minDistance={4}
      maxDistance={280}
      maxPolarAngle={Math.PI / 2 - 0.02}
      autoRotate={autoOrbit}
      autoRotateSpeed={0.75}
    />
  );
}
