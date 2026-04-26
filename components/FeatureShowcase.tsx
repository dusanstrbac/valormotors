"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const features = [
  {
    id: "01",
    title: "Aerodynamics",
    desc: "Sculpted by the wind, reducing drag to a mere 0.20 Cx.",
    img: "/aero.jpg"
  },
  {
    id: "02",
    title: "Intelligence",
    desc: "Neural-link processing unit that adapts to your driving style.",
    img: "/tech.jpg"
  },
  {
    id: "03",
    title: "Materials",
    desc: "A fusion of recycled carbon and aerospace-grade titanium.",
    img: "/materials.jpg"
  }
];

const FeatureShowcase = () => {
  return (
    <section className="relative bg-[#050505] text-white">
      {/* Container koji drži visinu za skrol (svaka stavka 100vh) */}
      <div className="relative mx-auto max-w-7xl px-10 md:px-20">
        
        {features.map((feature, i) => (
          <div key={feature.id} className="flex h-screen w-full items-center justify-between gap-20">
            
            {/* LEVA STRANA - Tekst koji se menja */}
            <div className="w-1/2">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ amount: 0.5 }}
                transition={{ duration: 0.8 }}
              >
                <span className="font-mono text-[#FF4D00] tracking-[0.5em] text-xs uppercase">
                  Engineering — {feature.id}
                </span>
                <h2 className="mt-6 text-7xl font-black italic uppercase leading-none tracking-tighter">
                  {feature.title}
                </h2>
                <p className="mt-8 max-w-md text-lg font-light leading-relaxed text-gray-400">
                  {feature.desc}
                </p>
                
                {/* Custom bar koji se puni */}
                <div className="mt-12 h-0.5 w-full bg-white/10">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                    className="h-full bg-[#FF4D00]" 
                  />
                </div>
              </motion.div>
            </div>

            {/* DESNA STRANA - Slika sa okvirom */}
            <div className="relative w-1/2 flex justify-center items-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ amount: 0.5 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className="relative aspect-4/5 w-[80%] overflow-hidden border border-white/10 bg-neutral-900 shadow-2xl shadow-black"
              >
                <Image
                  src={feature.img}
                  alt={feature.title}
                  fill
                  className="object-cover opacity-70 transition-transform duration-1000 hover:scale-110 hover:opacity-100"
                />
                
                {/* Vinjeta preko slike */}
                <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
              </motion.div>

              {/* Dekorative brojke u pozadini (iza slike) */}
              <span className="absolute -right-10 -bottom-10 z-[-1] text-[20vw] font-black italic text-white/2 leading-none select-none">
                {feature.id}
              </span>
            </div>

          </div>
        ))}

      </div>
    </section>
  );
};

export default FeatureShowcase;