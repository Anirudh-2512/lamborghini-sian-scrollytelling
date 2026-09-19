"use client";

import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-4 py-3 sm:px-8 sm:py-6 backdrop-blur-md bg-lamborghini-black/50 border-b border-light/10"
    >
      <div className="flex items-center gap-2">
        <div className="text-lg sm:text-2xl font-orbitron font-bold tracking-widest text-white uppercase">
          Lamborghini
        </div>
      </div>
      
      <button className="relative overflow-hidden group px-4 py-2 sm:px-6 border border-lamborghini-green text-lamborghini-green font-rajdhani text-sm sm:text-base font-semibold tracking-widest uppercase transition-all duration-300 hover:text-lamborghini-black">
        <span className="relative z-10">Inquire Now</span>
        <div className="absolute inset-0 h-full w-full bg-lamborghini-green transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out z-0"></div>
      </button>
    </motion.nav>
  );
}
