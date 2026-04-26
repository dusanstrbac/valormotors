"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const TechGrid = () => {
  return (
    <section className="bg-[#050505] py-40 px-6 md:px-20">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-16">
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-[#FF4D00] font-mono tracking-[0.5em] text-[10px] uppercase mb-2"
          >
            Engineering Deep-Dive
          </motion.p>
          <h2 className="text-4xl md:text-6xl font-black italic uppercase text-white tracking-tighter leading-none">
            Precision <span className="text-gray-700">& Control</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 h-auto md:h-162.5">
          
          {/* KOCKA 1: DIMENZIJE + TOP VIEW (Sada kao Background Image) */}
            <div 
            className="md:col-span-7 border border-white/10 relative group overflow-hidden"
            style={{
                backgroundImage: `url('/car-top-view.jpg')`,
                backgroundSize: 'contain',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                backgroundColor: '#0a0a0a', 
                backgroundBlendMode: 'luminosity', 
            }}
            >
            {/* Unutrašnji overlay za hover efekat (da posvetli sliku) */}
            <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-700 pointer-events-none" />

            {/* TVOJ KOD ZA KOTE - Ostaje isti, samo očišćen */}
            <div className="relative z-10 h-full p-10 flex flex-col justify-between pointer-events-none">
                <div className="flex justify-between items-start">
                <span className="text-[10px] font-mono text-[#FF4D00] uppercase tracking-[0.3em]">Dimensions</span>
                <div className="text-right font-mono text-[10px] text-gray-500">
                    SCALE: 1:10 <br /> UNIT: MM
                </div>
                </div>

                {/* Popravljen grid: col-cols-4 i Wheelbase umesto duplog Height */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-4">
                <div>
                    <p className="text-[#FF4D00] font-mono text-[10px] uppercase mb-1">Length</p>
                    <p className="text-2xl font-black italic text-white">4680</p>
                </div>
                <div>
                    <p className="text-[#FF4D00] font-mono text-[10px] uppercase mb-1">Width</p>
                    <p className="text-2xl font-black italic text-white">2020</p>
                </div>
                <div>
                    <p className="text-[#FF4D00] font-mono text-[10px] uppercase mb-1">Height</p>
                    <p className="text-2xl font-black italic text-white">1150</p>
                </div>
                {/* Sredio sam ti duplikat ovde */}
                <div>
                    <p className="text-[#FF4D00] font-mono text-[10px] uppercase mb-1">Wheelbase</p>
                    <p className="text-2xl font-black italic text-white">2900</p>
                </div>
                </div>
            </div>
            </div>

            {/* KOCKA 2: WHEELS & TYRES */}
            <div 
                className="md:col-span-5 border border-white/10 relative group overflow-hidden transition-all duration-700"
                style={{
                    backgroundColor: '#0a0a0a', 
                }}
            >
                {/* SLIKA KAO POSEBAN DIV KOJI SE ZUMIRA */}
                <div 
                    className="absolute inset-0 transition-all duration-1000 ease-out group-hover:scale-110 group-hover:brightness-125"
                    style={{
                        backgroundImage: `url('/apex-wheel.jpg')`, 
                        backgroundSize: 'cover',
                        backgroundPosition: '100% center', 
                        backgroundRepeat: 'no-repeat',
                        backgroundBlendMode: 'luminosity',
                        backgroundColor: '#0a0a0a',
                    }}
                />

                {/* Gradijent koji "gasi" sliku ka desnoj strani - mora biti iznad slike */}
                <div className="absolute inset-0 bg-linear-to-r from-transparent via-[#0a0a0a]/60 to-[#0a0a0a] pointer-events-none" />

                {/* SADRŽAJ */}
                <div className="relative z-10 h-full p-10 flex flex-col justify-between pointer-events-none">
                    
                    <div className="flex justify-between items-start">
                        <span className="text-[10px] font-mono text-[#FF4D00] uppercase tracking-[0.3em]">Wheel Assembly</span>
                        <span className="text-gray-600 font-mono text-[10px]">RADIAL TECH</span>
                    </div>

                    <div className="flex justify-end w-full">
                        <div className="text-right max-w-50">
                            <div className="mb-6">
                                <p className="text-gray-500 font-mono text-[10px] uppercase tracking-widest">Rim Material</p>
                                <h4 className="text-xl font-black italic text-white uppercase mt-1 leading-none">Forged Carbon</h4>
                                <p className="text-[11px] font-light text-gray-400 mt-2">21” Front // 22” Rear</p>
                            </div>

                            <div>
                                <p className="text-gray-500 font-mono text-[10px] uppercase tracking-widest">Tire Compound</p>
                                <h4 className="text-xl font-black italic text-white uppercase mt-1 leading-none">Apex Corsa GT</h4>
                                <p className="text-[11px] font-light text-gray-400 mt-2">305/30 R21 // 355/25 R22</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

          {/* KOCKA 3: STRUCTURE */}
          <div className="md:col-span-4 bg-[#FF4D00] p-10 flex flex-col justify-between group hover:bg-white transition-colors duration-500">
             <span className="text-[10px] font-mono text-black/60 uppercase tracking-widest font-bold">Chassis</span>
             <h3 className="text-3xl font-black italic uppercase text-black leading-[0.9]">
                Carbon <br /> Fiber <br /> Monocoque
             </h3>
             <p className="text-black/80 text-[11px] font-bold mt-4">
               Lagana karbonska konstrukcija za vrhunsku torzionu čvrstinu.
             </p>
          </div>
          
            {/* KOCKA 4: COCKPIT UI & CONNECTIVITY */}
            <div 
            className="md:col-span-8 border border-white/10 relative group overflow-hidden bg-[#0a0a0a]"
            >
            {/* JEDNA SLIKA - JEDAN DIV */}
            <div 
                className="absolute inset-0 transition-all duration-1000 ease-in-out 
                        grayscale group-hover:grayscale-0 
                        brightness-[0.4] group-hover:brightness-110 
                        scale-100 group-hover:scale-105"
                style={{
                backgroundImage: `url('/apex-cockpit.jpg')`, 
                backgroundSize: 'cover', 
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                }}
            />

            {/* Gradijent koji drži tekst čitljivim - uvek je tu */}
            <div className="absolute inset-0 bg-linear-to-r from-[#0a0a0a] via-[#0a0a0a]/60 to-transparent pointer-events-none" />

            {/* SADRŽAJ */}
            <div className="relative z-10 h-full p-10 flex flex-col justify-between pointer-events-none">
                
                <div className="flex justify-between items-start">
                <span className="text-[10px] font-mono text-[#FF4D00] uppercase tracking-[0.3em]">HMI Architecture</span>
                <span className="text-gray-600 font-mono text-[10px]">COCKPIT & UI</span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-8 max-w-2xl text-left">
                <div>
                    <p className="text-gray-500 font-mono text-[10px] uppercase tracking-widest">Displays</p>
                    <h4 className="text-xl font-black italic text-white uppercase mt-1 leading-none">17.2” Curved OLED</h4>
                    <p className="text-[11px] font-light text-gray-400 mt-2">Central monitor & dedicated 10” driver cluster.</p>
                </div>

                <div>
                    <p className="text-gray-500 font-mono text-[10px] uppercase tracking-widest">Software</p>
                    <h4 className="text-xl font-black italic text-white uppercase mt-1 leading-none">Apex Kernel</h4>
                    <p className="text-[11px] font-light text-gray-400 mt-2">v1.0.4 with Real-time adaptability.</p>
                </div>

                <div>
                    <p className="text-gray-500 font-mono text-[10px] uppercase tracking-widest">Connectivity</p>
                    <div className="flex gap-2 mt-2">
                    {['Satellite', '5G-SA', 'V2X'].map((item) => (
                        <span key={item} className="px-2 py-0.5 border border-white/10 text-[8px] font-mono text-white uppercase bg-white/5">
                        {item}
                        </span>
                    ))}
                    </div>
                </div>
                </div>
            </div>
            </div>

        </div>
      </div>
    </section>
  );
};

export default TechGrid;