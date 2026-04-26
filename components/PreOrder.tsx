import React from 'react';

const PreOrder = () => {
  return (
    <section className="relative h-150 w-full overflow-hidden border-t border-white/5">
      {/* BACKGROUND IMAGE */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url('/apex-launch.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.5)'
        }}
      />
      
      {/* GRADIENT OVERLAY - Da potamnimo levu stranu za tekst */}
      <div className="absolute inset-0 bg-linear-to-r from-[#0a0a0a] via-[#0a0a0a]/40 to-transparent z-1" />

      <div className="relative z-10 max-w-7xl mx-auto h-full px-6 flex items-center">
        <div className="max-w-xl">
          <span className="text-[#FF4D00] font-mono text-xs uppercase tracking-[0.5em] block mb-4">
            Limited Production // 01 of 50
          </span>
          
          <h2 className="text-5xl md:text-7xl font-black italic text-white uppercase tracking-tighter leading-none mb-6">
            Secure Your <br /> 
            <span className="text-white/20">Position.</span>
          </h2>
          
          <p className="text-gray-400 text-lg mb-10 leading-relaxed max-w-md">
            The first 50 units are reserved for founders and early visionaries. 
            Join the elite circle of the Apex project.
          </p>

          {/* INPUT FORM - Minimalisticko skroz */}
          <form className="flex flex-col sm:flex-row gap-4">
            <input 
              type="email" 
              placeholder="ENTER ENCRYPTED EMAIL"
              className="bg-white/5 border border-white/10 px-6 py-4 text-white font-mono text-sm focus:outline-none focus:border-[#FF4D00] transition-colors grow backdrop-blur-md"
            />
            <button className="bg-[#FF4D00] hover:bg-[#ff6a00] text-black font-black uppercase italic px-10 py-4 transition-all duration-300 transform hover:skew-x-[-10deg]">
              Authorize
            </button>
          </form>
          
          <div className="mt-6 flex items-center gap-4">
            <div className="flex -space-x-2">
              {[1,2,3].map(i => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-[#0a0a0a] bg-gray-800" />
              ))}
            </div>
            <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">
              42/50 Slots Reserved
            </span>
          </div>
        </div>
      </div>

      {/* DEKORATIVNI ELEMENT - Vertikalni tekst */}
      <div className="absolute right-10 bottom-10 hidden md:block">
        <span className="text-[120px] font-black italic text-white/2 uppercase leading-none select-none">
          Launch
        </span>
      </div>
    </section>
  );
};

export default PreOrder;