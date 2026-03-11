"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { MessageCircle, Send } from "lucide-react";

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    goal: "",
    experience: "beginner",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Construct WhatsApp message
    const phoneNumber = "919876543210"; // Updated for Bankura, West Bengal location
    const text = `Hi C3 Fitness! I'm interested in joining.%0A%0A*Name:* ${formData.name}%0A*Primary Goal:* ${formData.goal}%0A*Experience Level:* ${formData.experience}%0A*Message:* ${formData.message || "I'd like to learn more about your programs."}`;
    
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${text}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <section id="contact" className="w-full py-24 px-4 md:px-8 bg-background relative overflow-hidden border-t border-border/40">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-red/10 text-red border border-red/20 font-mono text-sm uppercase tracking-widest w-fit">
              <MessageCircle className="size-4" /> Ready to commit
            </div>
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-foreground leading-none">
              Initiate <br />
              <span className="text-orange">Contact.</span>
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-md font-medium mt-4">
              Submit your diagnostics. A coach will connect with you via WhatsApp to configure your optimal training protocol.
            </p>
            
            <div className="mt-12 flex flex-col gap-8">
              <div className="flex items-start gap-6 text-muted-foreground group">
                <div className="w-12 h-12 border border-border/50 bg-background flex items-center justify-center shrink-0 group-hover:border-red group-hover:text-red transition-colors flex-col">
                  <span className="font-mono font-bold text-foreground group-hover:text-red">01</span>
                </div>
                <div className="pt-2">
                  <h4 className="text-foreground font-bold uppercase tracking-wider mb-1">State Details</h4>
                  <p>Provide baseline physical stats and core objectives.</p>
                </div>
              </div>
              <div className="flex items-start gap-6 text-muted-foreground group">
                <div className="w-12 h-12 border border-border/50 bg-background flex items-center justify-center shrink-0 group-hover:border-cyan group-hover:text-cyan transition-colors flex-col">
                  <span className="font-mono font-bold text-foreground group-hover:text-cyan">02</span>
                </div>
                <div className="pt-2">
                  <h4 className="text-foreground font-bold uppercase tracking-wider mb-1">Coach Link</h4>
                  <p>Direct encrypted connection via WhatsApp line.</p>
                </div>
              </div>
              <div className="flex items-start gap-6 text-muted-foreground group">
                <div className="w-12 h-12 border border-border/50 bg-background flex items-center justify-center shrink-0 group-hover:border-orange group-hover:text-orange transition-colors flex-col">
                  <span className="font-mono font-bold text-foreground group-hover:text-orange">03</span>
                </div>
                <div className="pt-2">
                  <h4 className="text-foreground font-bold uppercase tracking-wider mb-1">Execute</h4>
                  <p>Begin physical transformation protocol seamlessly.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-background border border-border/40 p-8 md:p-12 relative"
          >
            {/* Corner Accents */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-red" />
            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-red" />
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-red" />
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-red" />

            <form onSubmit={handleSubmit} className="flex flex-col gap-6 relative z-10">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Subject Name</label>
                <input 
                  type="text" 
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-4 border border-border bg-black/50 focus:outline-hidden focus:border-red transition-colors text-foreground placeholder:text-muted-foreground/50"
                  placeholder="Enter Designator"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="goal" className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Primary Objective</label>
                <input 
                  type="text" 
                  id="goal"
                  name="goal"
                  required
                  value={formData.goal}
                  onChange={handleChange}
                  className="w-full px-4 py-4 border border-border bg-black/50 focus:outline-hidden focus:border-cyan transition-colors text-foreground placeholder:text-muted-foreground/50"
                  placeholder="e.g. Muscle Hypertrophy, Fat Loss"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="experience" className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Combat / Training Level</label>
                <select 
                  id="experience"
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  className="w-full px-4 py-4 border border-border bg-black/50 focus:outline-hidden focus:border-orange transition-colors text-foreground appearance-none"
                >
                  <option value="beginner">Level 1: Recruit (Beginner)</option>
                  <option value="intermediate">Level 2: Active (Intermediate)</option>
                  <option value="advanced">Level 3: Elite (Advanced)</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Additional Telemetry</label>
                <textarea 
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-4 border border-border bg-black/50 focus:outline-hidden focus:border-red transition-colors text-foreground resize-none placeholder:text-muted-foreground/50"
                  placeholder="Injuries, limiters, or specific tactical requests."
                />
              </div>

              <button 
                type="submit"
                className="w-full mt-4 py-5 bg-[#25D366] hover:bg-[#20bd5a] text-black font-black uppercase tracking-widest transition-colors flex items-center justify-center gap-3"
              >
                Transmit via WhatsApp <Send className="size-5" />
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
