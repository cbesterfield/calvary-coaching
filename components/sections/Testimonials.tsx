"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import AnimatedText from "@/components/ui/AnimatedText";
import { Quote } from "lucide-react";

// Static seed data — these are loaded from Convex in production
// but we use static data here for initial render before DB is seeded
const testimonials = [
  {
    name: "Jake M.",
    location: "Austin, TX",
    quote:
      "Cole's programming took me from a casual runner to finishing my first marathon. The attention to detail in every training block is unmatched.",
    achievement: "Completed first marathon — 3:42",
    category: "endurance",
  },
  {
    name: "Sarah K.",
    location: "Denver, CO",
    quote:
      "I signed up for Hyrox with zero idea what I was doing. Cole broke it down, built my base, and I finished in the top 30% of my age group.",
    achievement: "Top 30% Hyrox finish — first attempt",
    category: "hyrox",
  },
  {
    name: "Marcus T.",
    location: "Nashville, TN",
    quote:
      "In 6 months of working with Cole I hit a 405lb deadlift and lost 18 lbs. He keeps it real and holds you accountable without being a robot.",
    achievement: "405lb deadlift PR, -18 lbs",
    category: "strength",
  },
  {
    name: "Amber L.",
    location: "Chicago, IL",
    quote:
      "Best investment in myself I've ever made. Cole doesn't just give you workouts — he educates you so you understand the why behind everything.",
    achievement: "First pull-up, 30 lbs down, energy through the roof",
    category: "strength",
  },
  {
    name: "Dillon F.",
    location: "Atlanta, GA",
    quote:
      "Cole coached me to a 5k PR and then a half marathon PR in the same season. The periodization is legit — I was peaking at exactly the right time.",
    achievement: "5K: 19:48 | Half Marathon: 1:34",
    category: "endurance",
  },
  {
    name: "Emily R.",
    location: "Phoenix, AZ",
    quote:
      "As a busy mom of two I needed a plan that fit my life. Cole built something sustainable and I've kept the weight off for over a year.",
    achievement: "-22 lbs, sustained for 12+ months",
    category: "general",
  },
];

const categoryColors: Record<string, string> = {
  endurance: "text-blue-400",
  hyrox: "text-accent",
  strength: "text-emerald-400",
  general: "text-text-muted",
};

export default function Testimonials() {
  return (
    <SectionWrapper className="py-24 md:py-36 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent text-xs font-semibold uppercase tracking-[0.3em] mb-4 flex items-center gap-3"
          >
            <span className="w-6 h-px bg-accent" />
            Results That Speak
          </motion.p>
          <AnimatedText
            text={"ATHLETES.\nREAL RESULTS."}
            className="font-display text-[clamp(2.5rem,6vw,5rem)] text-white"
          />
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="bg-bg-card p-8 flex flex-col group hover:bg-bg-secondary transition-colors duration-300"
            >
              <Quote size={24} className="text-accent/40 mb-6 group-hover:text-accent/70 transition-colors duration-300" />

              <blockquote className="text-sm text-text-muted leading-relaxed mb-6 flex-1">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              <div className="border-t border-border pt-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-white">{t.name}</p>
                    <p className="text-xs text-text-dim">{t.location}</p>
                  </div>
                  <span
                    className={`text-xs font-semibold uppercase tracking-widest ${categoryColors[t.category]}`}
                  >
                    {t.category}
                  </span>
                </div>
                <p className="mt-3 text-xs text-accent font-semibold">{t.achievement}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
