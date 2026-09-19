"use client";

import { motion, useMotionValueEvent, MotionValue, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { hudPhases } from "@/data/carData";

interface SianExperienceProps {
  scrollYProgress: MotionValue<number>;
}

export default function SianExperience({ scrollYProgress }: SianExperienceProps) {
  const [activePhaseIndex, setActivePhaseIndex] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const activeIndex = hudPhases.findIndex(
      (phase) => latest >= phase.range[0] && latest <= phase.range[1]
    );
    if (activeIndex !== -1 && activeIndex !== activePhaseIndex) {
      setActivePhaseIndex(activeIndex);
    } else if (latest > 1.0) {
      setActivePhaseIndex(hudPhases.length - 1);
    }
  });

  const currentPhase = hudPhases[activePhaseIndex];

  return (
    <div className="absolute inset-x-0 bottom-0 top-[20%] pointer-events-none p-4 sm:p-8 md:p-16 flex flex-col justify-end z-20 pb-16 sm:pb-8">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPhase.id}
          initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -20, filter: "blur(4px)" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="max-w-xl pr-6 sm:pr-0"
        >
          <div className="flex items-center gap-3 sm:gap-4 mb-2">
            <h2 className="font-rajdhani text-lamborghini-green tracking-[0.2em] uppercase text-xs sm:text-sm font-semibold">
              {currentPhase.subtitle}
            </h2>
            <div className="h-px w-8 sm:w-12 bg-lamborghini-green/50"></div>
          </div>
          
          <h1 className="font-orbitron text-2xl sm:text-4xl md:text-6xl font-black text-white uppercase tracking-wider mb-4 sm:mb-8 drop-shadow-lg">
            {currentPhase.title}
          </h1>

          <div className="grid grid-cols-2 gap-4 sm:gap-8 md:gap-16 border-t border-carbon-gray/50 pt-4 sm:pt-8 backdrop-blur-sm">
            {currentPhase.specs.map((spec, i) => (
              <div key={i} className="flex flex-col">
                <span className="font-rajdhani text-gray-400 text-[10px] sm:text-xs tracking-widest uppercase mb-1">
                  {spec.label}
                </span>
                <span className="font-orbitron font-bold text-lg sm:text-2xl text-white">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>

          {currentPhase.action && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-6 sm:mt-12 pointer-events-auto group relative px-6 py-3 sm:px-8 sm:py-4 bg-lamborghini-green/10 border border-lamborghini-green text-lamborghini-green font-orbitron text-sm sm:text-base font-bold tracking-widest uppercase overflow-hidden"
            >
              <div className="absolute inset-0 bg-lamborghini-green translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
              <span className="relative z-10 group-hover:text-lamborghini-black transition-colors duration-300">
                {currentPhase.action}
              </span>
            </motion.button>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Progress Indicator */}
      <div className="absolute right-3 sm:right-8 md:right-16 top-1/2 -translate-y-1/2 flex flex-col items-center gap-3 sm:gap-4">
        {hudPhases.map((phase, i) => (
          <div
            key={i}
            className={`w-1 transition-all duration-500 rounded-full ${
              i === activePhaseIndex
                ? "h-8 sm:h-12 bg-lamborghini-green shadow-[0_0_10px_#00FF7F]"
                : "h-3 sm:h-4 bg-carbon-gray"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
