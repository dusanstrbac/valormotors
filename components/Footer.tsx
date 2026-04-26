'use client';
import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050505] pt-20 pb-10 px-6 md:px-20 border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* TOP PART: SYSTEM STATUS */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-20">
          <div className="col-span-2">
            <h3 className="text-[#FF4D00] font-mono text-[10px] uppercase tracking-[0.5em] mb-6">
              System Telemetry // Belgrade Hub
            </h3>
            <div className="space-y-2">
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 bg-[#FF4D00] rounded-full animate-pulse" />
                <span className="text-white font-mono text-xs uppercase">Kernel 1.0.4 Status: Operational</span>
              </div>
              <p className="text-gray-500 text-sm max-w-sm leading-relaxed">
                All systems synchronized. Apex Protocol is a division of Valor Motors, 
                redefining the boundaries of electric performance.
              </p>
            </div>
          </div>

          {/* Quick Access - Minimal */}
          <div>
            <h4 className="text-white font-black italic uppercase text-sm mb-6">Navigation</h4>
            <ul className="space-y-3">
              {['HMI Architecture', 'Aerodynamics', 'Pre-Order'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-500 hover:text-[#FF4D00] font-mono text-[10px] uppercase tracking-widest transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Build Info */}
          <div>
            <h4 className="text-white font-black italic uppercase text-sm mb-6">Build Info</h4>
            <div className="text-[10px] font-mono text-gray-500 uppercase leading-loose">
              Dev: ClickApp Team <br />
              Stack: Next.js + Three.js <br />
              Hosting: Vercel Edge
            </div>
          </div>
        </div>

        {/* BOTTOM PART: THE BIG LOGO & COPYRIGHT */}
        <div className="relative border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-end md:items-center">
          
          {/* Veliki transparentni natpis u pozadini */}
          <div className="absolute left-0 -top-5 select-none pointer-events-none opacity-[0.02]">
            <span className="text-[12vw] font-black italic uppercase leading-none">
              Valor Apex
            </span>
          </div>

          <div className="relative z-10 flex flex-col gap-2">
            <p className="text-gray-600 font-mono text-[9px] uppercase tracking-[0.2em]">
              © {currentYear} Valor Motors / Apex Protocol. All rights reserved.
            </p>
          </div>

          <div className="relative z-10 mt-6 md:mt-0">
             <div className="flex gap-8">
                <a href="#" className="text-white/20 hover:text-[#FF4D00] transition-colors uppercase italic font-black text-sm">Instagram</a>
                <a href="#" className="text-white/20 hover:text-[#FF4D00] transition-colors uppercase italic font-black text-sm">X.com</a>
                <a href="#" className="text-white/20 hover:text-[#FF4D00] transition-colors uppercase italic font-black text-sm">YouTube</a>
             </div>
          </div>
        </div>

        {/* FINAL DECORATION LINE */}
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: '100%' }}
          transition={{ duration: 2, ease: "easeInOut" }}
          className="h-px bg-linear-to-r from-transparent via-[#FF4D00]/50 to-transparent mt-16"
        />
      </div>
    </footer>
  );
};

export default Footer;