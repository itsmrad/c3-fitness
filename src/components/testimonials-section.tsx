"use client";

import { AnimatedTestimonials } from "./ui/animated-testimonials";

const testimonials = [
  {
    quote:
      "C3 Fitness completely changed my approach to health. The coaches are phenomenal, and the community is incredibly supportive. I've never felt stronger or more confident.",
    name: "Priya Desai",
    designation: "Member since 2023",
    src: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop",
  },
  {
    quote:
      "I was stuck in a plateau for years until I joined the Powerlifting program here. The attention to form and programming is next level. Highly recommend to anyone serious about results.",
    name: "Vikram Singh",
    designation: "Competitive Powerlifter",
    src: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop",
  },
  {
    quote:
      "The energy in the High Intensity classes is infectious! Even on days when I don't feel like working out, the environment at C3 pushes me to give my best.",
    name: "Ananya Patel",
    designation: "Morning Crew Regular",
    src: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=2070&auto=format&fit=crop",
  },
  {
    quote:
      "As someone who was intimidated by commercial gyms, C3 felt like a breath of fresh air. It's truly a place where egos are left at the door and everyone roots for your success.",
    name: "Rahul Sharma",
    designation: "Functional Fitness Graduate",
    src: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=2066&auto=format&fit=crop",
  },
];

export function TestimonialsSection() {
  return (
    <section className="w-full py-24 px-4 md:px-8 bg-background border-y border-border/40 overflow-hidden">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 max-w-2xl mx-auto space-y-4">
          <h2 className="font-mono text-sm tracking-widest text-red uppercase">
            Protocol // Feedback
          </h2>
          <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-foreground">
            Stories from the <span className="text-cyan">Floor</span>
          </h3>
          <p className="text-lg text-muted-foreground font-medium">
            Don&apos;t just take our word for it. Hear from those who put in the work every day.
          </p>
        </div>

        <AnimatedTestimonials testimonials={testimonials} autoplay={true} />
      </div>
    </section>
  );
}
