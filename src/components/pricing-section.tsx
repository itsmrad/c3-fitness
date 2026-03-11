"use client";

import { Check, ArrowRight } from "lucide-react";
import { motion } from "motion/react";

const plans = [
  {
    name: "Base Protocol",
    price: "₹1,000",
    duration: "/mo",
    description: "Standard facility access. Unrestricted.",
    features: [
      "Full facility access",
      "2 Group classes per week",
      "Locker room access",
      "Month-to-month commitment",
    ],
    highlight: false,
    colorAccent: "hover:border-white",
  },
  {
    name: "Elite 6-Month",
    price: "₹850",
    duration: "/mo",
    description: "Mid-term commitment for serious athletes.",
    features: [
      "Full facility access",
      "Unlimited group classes",
      "1 Personal training session/mo",
      "Locker & towel service",
      "Nutrition protocol baseline",
    ],
    highlight: true,
    colorAccent: "hover:border-red",
  },
  {
    name: "Vanguard 12-Month",
    price: "₹750",
    duration: "/mo",
    description: "Total annual transformation protocol.",
    features: [
      "Full facility access",
      "Unlimited group classes",
      "2 Personal training sessions/mo",
      "Premium locker & towel service",
      "Advanced nutrition & recovery",
      "Tactical guest passes (2/mo)",
    ],
    highlight: false,
    colorAccent: "hover:border-cyan",
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="w-full py-24 px-4 md:px-8 bg-background relative border-t border-border/40 overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-red/5 blur-3xl rounded-full pointer-events-none -translate-y-1/2" />

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center mb-20 max-w-2xl mx-auto space-y-4">
          <h2 className="font-mono text-sm tracking-widest text-red uppercase">
            Protocol // Investment
          </h2>
          <h3 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-foreground leading-none">
            Choose Your <span className="text-cyan">Tier</span>
          </h3>
          <p className="text-xl text-muted-foreground font-medium mt-4">
            Transparent pricing metrics. State your commitment duration.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 items-stretch">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`group relative flex flex-col p-8 md:p-10 bg-black border transition-all duration-300 ${
                plan.highlight 
                  ? "border-red md:-translate-y-6 shadow-2xl shadow-red/10 h-full" 
                  : "border-border/50 hover:-translate-y-2 hover:shadow-2xl"
              } ${plan.colorAccent}`}
            >
              {plan.highlight && (
                <div className="absolute top-0 right-8 -translate-y-1/2 px-4 py-1.5 bg-red text-white text-xs font-black uppercase tracking-widest border border-red shadow-md">
                  Optimal Choice
                </div>
              )}

              <div className="mb-8 relative z-10">
                <h4 className="text-2xl font-black uppercase tracking-tight text-foreground mb-2">{plan.name}</h4>
                <p className="text-sm font-mono text-muted-foreground mb-8 uppercase tracking-wider h-10">{plan.description}</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl md:text-6xl font-black tracking-tighter text-foreground">{plan.price}</span>
                  <span className="text-muted-foreground font-mono uppercase text-sm tracking-widest">{plan.duration}</span>
                </div>
              </div>

              <div className="flex-1 space-y-5 mb-10 relative z-10">
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div className="mt-1 flex items-center justify-center shrink-0 text-red">
                      <Check className="size-5 stroke-3" />
                    </div>
                    <span className="text-base text-muted-foreground font-medium">{feature}</span>
                  </div>
                ))}
              </div>

              <button
                className={`w-full py-5 text-sm font-black uppercase tracking-widest transition-colors flex items-center justify-center gap-3 relative z-10 ${
                  plan.highlight
                    ? "bg-red text-white hover:bg-red/90 shadow-md shadow-red/20"
                    : "bg-background border border-border/80 text-foreground hover:bg-white hover:text-black hover:border-white"
                }`}
              >
                Initiate <ArrowRight className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
