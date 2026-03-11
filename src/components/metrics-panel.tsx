"use client";

import { motion } from "motion/react";

const metrics = [
  { id: "SYS.01", label: "Active Roster", value: "200+", color: "text-foreground", shadowX: "group-hover:translate-x-1" },
  { id: "SYS.02", label: "Weekly Operations", value: "24", color: "text-cyan", shadowX: "group-hover:-translate-y-1" },
  { id: "SYS.03", label: "Elite Instructors", value: "6", color: "text-orange", shadowX: "group-hover:-translate-x-1" }
];

export function MetricsPanel() {
  return (
    <section className="w-full border-y border-border/50 bg-black relative overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px] pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border/50">
          {metrics.map((metric, i) => (
            <motion.div 
              key={metric.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`flex flex-col items-center justify-center p-12 md:p-16 relative group cursor-pointer overflow-hidden transition-colors hover:bg-white/5 ${i === 0 ? "border-t-0" : ""}`}
            >
              {/* Tactical ID */}
              <div className="absolute top-4 left-4 font-mono text-[10px] uppercase tracking-widest text-muted-foreground/30 group-hover:text-red transition-colors">
                {metric.id}
              </div>
              
              {/* Corner Accents on Hover */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-transparent group-hover:border-red transition-colors" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-transparent group-hover:border-red transition-colors" />

              <div className="relative">
                {/* Glitch Shadow Effect */}
                <span className={`absolute inset-0 text-7xl md:text-8xl font-black opacity-0 group-hover:opacity-40 text-red transition-all duration-300 ${metric.shadowX}`}>
                  {metric.value}
                </span>
                <h3 className={`relative text-7xl md:text-8xl font-black ${metric.color} mb-4 tracking-tighter mix-blend-difference`}>
                  {metric.value}
                </h3>
              </div>
              
              <p className="text-sm font-bold text-muted-foreground uppercase tracking-[0.3em]">{metric.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
