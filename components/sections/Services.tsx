"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import SectionWrapper from "@/components/ui/SectionWrapper";
import AnimatedText from "@/components/ui/AnimatedText";
import { Zap, Activity, Trophy } from "lucide-react";

const services = [
  {
    icon: Activity,
    category: "01",
    name: "Endurance\nRunning",
    description:
      "From 5K to ultramarathon. Build your aerobic base, sharpen your race-day strategy, and peak when it matters most. Programming rooted in proven periodization.",
    features: ["Race-specific plans", "Zone 2 training", "Speed work", "Taper & peak"],
    href: "/coaching",
    color: "from-red-950/30 to-transparent",
  },
  {
    icon: Zap,
    category: "02",
    name: "Strength\nTraining",
    description:
      "Get stronger, leaner, and more resilient. Whether you&apos;re chasing PRs or your first pull-up, the programming meets you where you are and takes you further.",
    features: ["Hypertrophy & strength", "Compound movement focus", "Progressive overload", "Body recomposition"],
    href: "/coaching",
    color: "from-neutral-800/30 to-transparent",
  },
  {
    icon: Trophy,
    category: "03",
    name: "Hyrox\nTraining",
    description:
      "The ultimate functional fitness race demands a unique blend of running and strength. Train specifically for the event, not around it.",
    features: ["Ski-erg, sled, burpees", "Race simulations", "Event strategy", "Transition training"],
    href: "/coaching",
    color: "from-red-950/30 to-transparent",
  },
];

export default function Services() {
  return (
    <SectionWrapper className="py-24 md:py-36 px-6 bg-bg-secondary">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-accent text-xs font-semibold uppercase tracking-[0.3em] mb-4 flex items-center gap-3"
            >
              <span className="w-6 h-px bg-accent" />
              What I Coach
            </motion.p>
            <AnimatedText
              text={"THREE DISCIPLINES.\nONE COACH."}
              className="font-display text-[clamp(2.5rem,6vw,5rem)] text-white"
            />
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-text-muted text-sm max-w-xs leading-relaxed"
          >
            Not a one-size-fits-all app. Real coaching tailored to your body,
            your life, and your goals.
          </motion.p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-px bg-border">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="group relative bg-bg-card p-8 md:p-10 flex flex-col overflow-hidden hover:bg-bg-secondary transition-colors duration-500 cursor-pointer"
              >
                {/* Hover gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-b ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />

                {/* Red top line on hover */}
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

                <div className="relative">
                  <div className="flex items-start justify-between mb-8">
                    <span className="font-display text-5xl text-border group-hover:text-accent/20 transition-colors duration-300">
                      {service.category}
                    </span>
                    <Icon size={22} className="text-text-dim group-hover:text-accent transition-colors duration-300" />
                  </div>

                  <h3 className="font-display text-[clamp(2rem,4vw,3rem)] text-white mb-5 whitespace-pre-line">
                    {service.name}
                  </h3>

                  <p className="text-text-muted text-sm leading-relaxed mb-8">
                    {service.description.replace("&apos;", "'")}
                  </p>

                  <ul className="space-y-2 mb-10">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-center gap-3 text-xs text-text-dim">
                        <span className="w-1 h-1 rounded-full bg-accent flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-text-muted group-hover:text-white transition-colors duration-300"
                  >
                    See Packages
                    <span className="w-4 h-px bg-current group-hover:w-8 transition-all duration-300" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
