"use client";

import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, ContactShadows } from '@react-three/drei';
import { motion } from 'framer-motion';
import { ValorApex } from './3d/ValorApex';

const HeroReveal = () => {
  return (
    // 1. Smanjena visina sa 300vh na 220vh da se eliminisao prazan hod
    <section className="relative h-[220vh] bg-[#050505]">
      
      {/* 3D SCENA - STICKY */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <Canvas camera={{ position: [0, 1.2, 10], fov: 45 }} dpr={[1, 1.5]}>
          <Suspense fallback={null}>
            <ValorApex />
            <Environment preset="night" />
            <ambientLight intensity={0.4} />
            <spotLight position={[10, 10, 10]} intensity={1.5} color="#fff" />
            <rectAreaLight width={10} height={10} intensity={5} position={[-5, 5, 5]} color="#FF4D00" />
            <ContactShadows position={[0, -2.2, 0]} opacity={0.4} scale={20} blur={2.5} far={1.5} />
          </Suspense>
        </Canvas>
        
        {/* TEHNIČKI GRID OVERLAY - Popunjava prazan prostor i daje inženjerski vibe */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]" 
             style={{ 
               backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), 
                                 linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
               backgroundSize: '40px 40px' 
             }} 
        />

        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)]" />
      </div>

      {/* SADRŽAJ - Z20 */}
      <div className="absolute top-0 left-0 w-full z-20 pointer-events-none">
        
        {/* 1. SEKCIJA: INTRO - Sada zauzima 80% ekrana umesto 100% */}
        <div className="h-[80vh] flex flex-col justify-center px-6 md:px-20">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-[#FF4D00] font-mono tracking-[0.5em] md:tracking-[1em] text-[8px] md:text-[10px] mb-4 uppercase">Valor Motors</h2>
            <h1 className="text-7xl md:text-[10vw] font-black leading-none italic text-white uppercase">APEX</h1>
          </motion.div>
        </div>

        {/* 2. SEKCIJA: SPEC GRID - Približili smo je gornjoj sekciji */}
        <div className="min-h-[80vh] flex items-center justify-start px-6 md:px-20 text-white uppercase">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-x-6 md:gap-x-16 gap-y-8 md:gap-y-10 border-l-2 border-[#FF4D00] pl-6 md:pl-10 py-6 md:py-10 bg-black/40 backdrop-blur-sm"
          >
            {[
              { label: "Power Output", val: "1200", unit: "KW" },
              { label: "Top Speed", val: "345", unit: "KM/H" },
              { label: "0-100 KM/H", val: "1.9", unit: "SEC" },
              { label: "Curb Weight", val: "1450", unit: "KG" },
              { label: "Energy Core", val: "95", unit: "KWH" },
              { label: "Drive Unit", val: "AWD", unit: "V2" },
            ].map((spec, index) => (
              <div key={index}>
                <p className="text-gray-500 font-mono text-[8px] md:text-[10px] tracking-widest uppercase mb-1">{spec.label}</p>
                <h3 className="text-2xl md:text-5xl font-black italic">
                  {spec.val}<span className="text-sm md:text-lg text-[#FF4D00] ml-1">{spec.unit}</span>
                </h3>
              </div>
            ))}
          </motion.div>
        </div>

        {/* 3. SEKCIJA: CYBERCORE - Zauzima preostali prostor */}
        <div className="h-[60vh] flex flex-col justify-center p-10 md:p-20 items-center text-white uppercase">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <p className="text-[#FF4D00] font-mono tracking-[0.3em] md:tracking-[0.5em] text-[8px] md:text-[10px] mb-2 uppercase">Neural Link Interface</p>
            <h2 className="text-2xl md:text-4xl font-bold italic border-b border-[#FF4D00] pb-2 inline-block">Cybercore System</h2>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default HeroReveal;