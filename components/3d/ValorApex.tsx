"use client";

import React, { useRef, useMemo, useState, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useGLTF, Float } from '@react-three/drei';
import { useScroll } from 'framer-motion';

export const ValorApex = () => {
  const group = useRef<THREE.Group>(null);
  const { scene } = useGLTF('/models/cyberpunk_car.glb');
  const clonedScene = useMemo(() => scene.clone(), [scene]);
  const { scrollYProgress } = useScroll();
  const { viewport } = useThree();

  // Pratimo da li je mobilni uređaj (breakpoint 768px)
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useFrame(() => {
    const currentScroll = scrollYProgress.get();
    // Skaliranje scroll-a za 3 ekrana visine
    const t = THREE.MathUtils.clamp(currentScroll * 3, 0, 1); 

    if (group.current) {
      // 1. ROTACIJA (Može ostati ista, radi dobro na oba)
      group.current.rotation.y = THREE.MathUtils.lerp(1.6, 3.8, t);

      // 2. RESPONSIVE LOGIKA POZICIJE
      if (t <= 0.6) {
        const firstPhaseT = t / 0.6;
        
        // Na desktopu auto ide desno (x: 1 -> 2.5)
        // Na mobilnom auto ostaje centriran ili se blago pomera (x: 0 -> 0.5)
        const targetX = isMobile 
          ? THREE.MathUtils.lerp(0, 0.5, firstPhaseT) 
          : THREE.MathUtils.lerp(1, 2.5, firstPhaseT);

        // Na mobilnom spustamo auto malo nize jer tekst ide preko vrha
        const targetY = isMobile ? -1 : -0.5;

        group.current.position.x = targetX;
        group.current.position.y = targetY;
        group.current.position.z = 0;

      } else {
        const secondPhaseT = (t - 0.6) / 0.4;
        
        // Druga faza: Zoom na Cybercore
        // Na mobilnom zumiramo agresivnije (z ide do 15 umesto 12) jer je ekran uski
        const targetX = isMobile 
          ? THREE.MathUtils.lerp(0.5, 0, secondPhaseT) 
          : THREE.MathUtils.lerp(2.5, 0, secondPhaseT);

        const targetZ = isMobile 
          ? THREE.MathUtils.lerp(0, 15, secondPhaseT) 
          : THREE.MathUtils.lerp(0, 12, secondPhaseT);

        const targetY = isMobile 
          ? THREE.MathUtils.lerp(-1, -1.8, secondPhaseT) 
          : THREE.MathUtils.lerp(-0.5, -1.3, secondPhaseT);

        group.current.position.x = targetX;
        group.current.position.z = targetZ;
        group.current.position.y = targetY;
      }

      // 3. RESPONSIVE SCALE
      // Na mobilnom auto mora biti malo manji u prvoj fazi da ne bi dodirivao ivice
      const baseScale = isMobile ? 0.007 : 0.01;
      group.current.scale.setScalar(baseScale);
    }
  });

  return (
    <group ref={group}>
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.4}>
        {/* Resetujemo internu poziciju primitive-a na 0 jer group kontrolise sve */}
        <primitive object={clonedScene} position={[0, 0, 0]} />
      </Float>
    </group>
  );
};

useGLTF.preload('/models/cyberpunk_car.glb');