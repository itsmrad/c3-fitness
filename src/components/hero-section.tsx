"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative w-full min-h-[85vh] flex items-center overflow-hidden bg-background py-20 px-4 md:px-8 border-b border-border/40">
      {/* Raw atmospheric background with abstract grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px] z-0" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-red/5 blur-[100px] z-0 pointer-events-none" />

      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10">
        
        <div className="flex flex-col gap-6 max-w-2xl">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 border border-red/20 bg-red/10 text-red font-mono text-xs uppercase tracking-widest w-fit"
          >
            Protocol 01 // Initiate
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-foreground leading-[0.9]"
          >
            Transform <br />
            <span className="text-red">Your Body.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-lg font-medium"
          >
            Join an elite fitness collective dedicated to actual results. No excuses. Pure performance.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mt-6"
          >
            <button className="group relative bg-red text-white px-8 py-5 font-black uppercase tracking-widest transition-all hover:bg-red/90 flex items-center gap-3 overflow-hidden">
              <span className="relative z-10 flex items-center gap-3">
                Begin Protocol
                <ArrowRight className="size-6 group-hover:translate-x-2 transition-transform duration-300" />
              </span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
            </button>
            <button className="group relative bg-transparent text-foreground border border-border/50 hover:border-cyan hover:text-cyan px-8 py-5 font-bold uppercase tracking-widest transition-colors flex items-center justify-center">
              View Schedules
            </button>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative w-full aspect-square md:aspect-4/3 lg:aspect-square flex items-center justify-center p-4 lg:p-0"
        >
          {/* Tactical Image Composite */}
          <div className="relative w-full h-full max-w-md mx-auto group cursor-pointer">
            
            {/* Background Glitch Offset Shadows */}
            <div className="absolute inset-0 bg-cyan translate-x-3 translate-y-3 opacity-0 group-hover:opacity-100 transition-all duration-500 z-0 [clip-path:polygon(0_0,100%_0,100%_calc(100%-40px),calc(100%-40px)_100%,0_100%)]" />
            <div className="absolute inset-0 bg-red -translate-x-3 -translate-y-3 opacity-0 group-hover:opacity-100 transition-all duration-500 z-0 [clip-path:polygon(0_0,100%_0,100%_calc(100%-40px),calc(100%-40px)_100%,0_100%)]" />

            {/* Main Image Container */}
            <div className="relative w-full h-full bg-black z-10 transition-transform duration-500 overflow-hidden [clip-path:polygon(0_0,100%_0,100%_calc(100%-40px),calc(100%-40px)_100%,0_100%)] border border-white/5">
              
              <img 
                src="/gym-hero.jpg" 
                alt="High Performance Gym"
                className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 scale-110 group-hover:scale-100 mix-blend-luminosity group-hover:mix-blend-normal"
              />

              {/* Gradient Mask for fading image into the background */}
              <div className="absolute inset-0 bg-linear-to-t from-background via-background/40 to-transparent z-10 opacity-100 group-hover:opacity-60 transition-opacity duration-500" />
              <div className="absolute inset-0 bg-linear-to-r from-background via-transparent to-transparent z-10 w-1/2 opacity-100 group-hover:opacity-40 transition-opacity duration-500" />
              
              {/* Tactical Overlays (HUD Elements) */}
              <div className="absolute top-6 left-6 z-20 flex flex-col gap-2 pointer-events-none">
                <div className="flex items-center gap-2">
                  <div className="size-2 bg-red animate-pulse" />
                  <span className="font-mono text-xs text-white uppercase tracking-widest font-bold">Live // System</span>
                </div>
                <div className="w-12 h-px bg-red/50" />
              </div>

              <div className="absolute bottom-12 right-6 z-20 pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0 text-right">
                <span className="font-mono text-[10px] text-cyan uppercase tracking-widest block mb-1">Target Locked</span>
                <span className="font-mono text-xl text-white uppercase tracking-tighter block font-black">Optimal</span>
              </div>
              
              <div className="absolute top-6 right-6 z-20 pointer-events-none opacity-50 group-hover:opacity-100 transition-opacity">
                <ArrowRight className="size-6 text-white -rotate-45" />
              </div>

              {/* Angle Cut Highlight (bottom right) */}
              <div className="absolute bottom-0 right-0 w-24 h-24 border-b-2 border-r-2 border-cyan opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20" style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }} />

              {/* Scanline overlay */}
              <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.4)_50%)] bg-size-[100%_4px] pointer-events-none opacity-50 z-20 mix-blend-overlay" />
              
              {/* Red tint overlay on hover */}
              <div className="absolute inset-0 bg-cyan/0 group-hover:bg-cyan/10 transition-colors duration-500 z-10 pointer-events-none mix-blend-overlay" />
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
