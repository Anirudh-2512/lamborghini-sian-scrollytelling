"use client";

import { useScroll, motion } from "framer-motion";
import { useRef } from "react";
import Navbar from "@/components/Navbar";
import SianScrollCanvas from "@/components/SianScrollCanvas";
import SianExperience from "@/components/SianExperience";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll progress purely over the 700vh container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <main className="bg-lamborghini-black min-h-screen text-white selection:bg-lamborghini-green selection:text-lamborghini-black">
      <Navbar />

      {/* The master scroll section controlling the sequence */}
      <section ref={containerRef} className="relative h-[700vh] z-0">
        {/* Sticky wrapper stays fixed while scrolling through the 700vh */}
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <SianScrollCanvas scrollYProgress={scrollYProgress} />
          <SianExperience scrollYProgress={scrollYProgress} />
        </div>
      </section>

      {/* Post-sequence content */}
      <section className="relative z-10 bg-lamborghini-black py-20 sm:py-32 px-4 sm:px-8 md:px-16 border-t border-carbon-gray">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-center mb-24"
          >
            <h2 className="font-orbitron font-black text-3xl sm:text-5xl md:text-7xl uppercase mb-6 tracking-wide drop-shadow-md">
              Beyond Next<span className="text-lamborghini-green">-</span>Gen
            </h2>
            <p className="font-rajdhani text-base sm:text-xl text-gray-400 max-w-3xl mx-auto font-light leading-relaxed px-2 sm:px-0">
              The Sián FKP 37 is the first super sports car powered by a V12 engine and hybrid technology based on supercapacitors. Its powerful V12 engine, coupled with electric boost, creates an unrivaled gem of engineering and technology.
            </p>
          </motion.div>
          
          {/* SpecsGrid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
             <div className="bg-carbon-gray/30 p-6 sm:p-8 border border-carbon-gray rounded-sm backdrop-blur-sm hover:border-lamborghini-green/50 transition-colors duration-500">
               <h3 className="font-rajdhani text-lamborghini-green uppercase tracking-widest text-sm mb-4">Displacement</h3>
               <p className="font-orbitron text-2xl sm:text-4xl font-bold">6,498 cm³</p>
               <p className="font-rajdhani text-gray-400 mt-2">(396.5 cu in)</p>
             </div>
             <div className="bg-carbon-gray/30 p-6 sm:p-8 border border-carbon-gray rounded-sm backdrop-blur-sm hover:border-lamborghini-green/50 transition-colors duration-500">
               <h3 className="font-rajdhani text-lamborghini-green uppercase tracking-widest text-sm mb-4">Transmission</h3>
               <p className="font-orbitron text-2xl sm:text-4xl font-bold">ISR 7-Speed</p>
               <p className="font-rajdhani text-gray-400 mt-2">Independent Shifting Rods</p>
             </div>
             <div className="bg-carbon-gray/30 p-6 sm:p-8 border border-carbon-gray rounded-sm backdrop-blur-sm hover:border-lamborghini-green/50 transition-colors duration-500">
               <h3 className="font-rajdhani text-lamborghini-green uppercase tracking-widest text-sm mb-4">Electric Motor</h3>
               <p className="font-orbitron text-2xl sm:text-4xl font-bold">34 CV</p>
               <p className="font-rajdhani text-gray-400 mt-2">48V e-motor incorporated in the gearbox</p>
             </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#050505] py-12 px-8 text-center border-t border-carbon-gray/50 relative z-10">
        <div className="font-orbitron text-2xl uppercase tracking-widest mb-6">Lamborghini</div>
        <p className="font-rajdhani text-gray-500 text-sm">
          © 2026 Automobili Lamborghini S.p.A. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
