"use client";

import { motion } from "motion/react";
import { Target, Zap, ShieldAlert, HeartPulse, ArrowRight } from "lucide-react";

const programs = [
  {
    id: "P01",
    title: "Strength & Muscle",
    description: "Build a solid foundation with expert-led weightlifting programs designed for all experience levels.",
    icon: Target,
    colorAccent: "hover:border-red",
    iconAccent: "group-hover:text-red",
    bgAccent: "group-hover:bg-red/10",
  },
  {
    id: "P02",
    title: "Powerlifting",
    description: "Master the big three: squat, bench, and deadlift. Focus on raw strength and technique.",
    icon: ShieldAlert,
    colorAccent: "hover:border-orange",
    iconAccent: "group-hover:text-orange",
    bgAccent: "group-hover:bg-orange/10",
  },
  {
    id: "P03",
    title: "High Intensity",
    description: "Fast-paced, high-energy classes that burn calories and improve cardiovascular endurance.",
    icon: Zap,
    colorAccent: "hover:border-cyan",
    iconAccent: "group-hover:text-cyan",
    bgAccent: "group-hover:bg-cyan/10",
  },
  {
    id: "P04",
    title: "Functional Fitness",
    description: "Train for everyday life. Improve agility, mobility, and core strength in a supportive setting.",
    icon: HeartPulse,
    colorAccent: "hover:border-white",
    iconAccent: "group-hover:text-white",
    bgAccent: "group-hover:bg-white/10",
  }
];

export function FacilityGrid() {
  return (
    <section className="w-full py-24 px-4 md:px-8 bg-background border-b border-border/40 relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-cyan/5 blur-3xl rounded-full pointer-events-none" />

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center mb-20 max-w-2xl mx-auto space-y-4">
          <h2 className="font-mono text-sm tracking-widest text-cyan uppercase">
            Protocol // Offerings
          </h2>
          <h3 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-foreground leading-none">
            Core <span className="text-red">Programs</span>
          </h3>
          <p className="text-xl text-muted-foreground font-medium mt-4">
            Specialized modalities designed to forge resilience and explosive power.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 cursor-pointer">
          {programs.map((program, i) => (
            <motion.div 
              key={program.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`group relative bg-background border border-border/50 p-8 md:p-10 transition-all duration-300 ${program.colorAccent} hover:-translate-y-2 hover:shadow-2xl z-10`}
            >
              {/* Internal ID overlay */}
              <div className="absolute top-6 right-8 font-mono text-4xl font-black text-muted-foreground/10 group-hover:text-muted-foreground/30 transition-colors pointer-events-none">
                {program.id}
              </div>

              <div className={`w-16 h-16 border border-border/50 flex flex-col items-center justify-center mb-8 bg-black transition-all duration-300 ${program.bgAccent}`}>
                <program.icon className={`size-8 text-foreground transition-colors duration-300 ${program.iconAccent}`} />
              </div>
              
              <h4 className="text-3xl font-black uppercase tracking-tight text-foreground mb-4">{program.title}</h4>
              <p className="text-lg text-muted-foreground font-medium leading-relaxed mb-8 pr-4">
                {program.description}
              </p>
              
              <div className={`flex items-center text-sm font-bold uppercase tracking-widest text-foreground transition-colors duration-300 ${program.iconAccent}`}>
                Deploy Protocol
                <ArrowRight className="ml-3 size-5 transition-transform duration-300 group-hover:translate-x-2" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
