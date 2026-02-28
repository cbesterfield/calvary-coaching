"use client";

import { motion } from "framer-motion";
import AnimatedText from "@/components/ui/AnimatedText";
import SectionWrapper from "@/components/ui/SectionWrapper";
import PackageCard from "@/components/coaching/PackageCard";
import { Activity, Zap, Trophy, Target } from "lucide-react";
import Link from "next/link";

const packages = [
  {
    name: "Foundation",
    tagline: "For athletes ready to build their base",
    price: 149,
    billingPeriod: "month",
    category: "general",
    features: [
      "Customized weekly training plan",
      "Nutrition framework & guidance",
      "Weekly check-in via messaging",
      "Access to exercise video library",
      "Monthly programming review",
    ],
    highlighted: false,
  },
  {
    name: "Performance",
    tagline: "For athletes chasing a specific goal",
    price: 249,
    billingPeriod: "month",
    category: "endurance",
    features: [
      "Everything in Foundation",
      "Event-specific programming",
      "Bi-weekly video check-in calls",
      "Race/event strategy & taper planning",
      "Real-time plan adjustments",
      "Priority messaging response",
    ],
    highlighted: true,
  },
  {
    name: "Elite",
    tagline: "For those who want it all",
    price: 399,
    billingPeriod: "month",
    category: "elite",
    features: [
      "Everything in Performance",
      "Daily check-ins & accountability",
      "Weekly 1:1 video coaching call",
      "Full nutrition coaching & meal planning",
      "Movement screen & form analysis",
      "Direct access to Cole 24/7",
      "Quarterly performance review",
    ],
    highlighted: false,
  },
];

const disciplines = [
  {
    icon: Activity,
    name: "Endurance Running",
    bullets: [
      "5K to ultramarathon programming",
      "Zone 2 base building",
      "VO₂ max development",
      "Race-specific taper planning",
      "Injury prevention & load management",
    ],
  },
  {
    icon: Zap,
    name: "Strength Training",
    bullets: [
      "Hypertrophy & strength phases",
      "Compound movement mastery",
      "Progressive overload systems",
      "Body recomposition support",
      "Mobility & accessory work",
    ],
  },
  {
    icon: Trophy,
    name: "Hyrox",
    bullets: [
      "Event-specific conditioning",
      "Ski-erg, sled, burpee programming",
      "Running + strength integration",
      "Race day strategy",
      "Transition training",
    ],
  },
  {
    icon: Target,
    name: "General Health",
    bullets: [
      "Weight loss / body comp goals",
      "Sustainable habit building",
      "Flexible programming for busy lives",
      "Energy & performance optimization",
      "Long-term health focus",
    ],
  },
];

export default function CoachingPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-24 px-6 relative">
        <div className="absolute top-20 right-0 w-80 h-80 bg-accent/5 rounded-full blur-[100px]" />
        <div className="max-w-7xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-accent text-xs font-semibold uppercase tracking-[0.3em] mb-6 flex items-center gap-3"
          >
            <span className="w-6 h-px bg-accent" />
            Coaching Packages
          </motion.p>
          <AnimatedText
            text={"CHOOSE YOUR\nPROGRAM."}
            className="font-display text-[clamp(3rem,8vw,8rem)] text-white mb-6"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-text-muted text-lg max-w-2xl leading-relaxed"
          >
            Every package includes fully custom programming built around your schedule,
            your goals, and your life. No templates. No one-size-fits-all.
          </motion.p>
        </div>
      </section>

      {/* Pricing */}
      <SectionWrapper className="py-12 pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            {packages.map((pkg, i) => (
              <PackageCard key={pkg.name} pkg={pkg} index={i} />
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-center text-text-dim text-sm mt-10"
          >
            Not sure which package is right for you?{" "}
            <Link href="/contact" className="text-accent hover:text-accent-hover underline underline-offset-4">
              Apply and we&apos;ll figure it out together.
            </Link>
          </motion.p>
        </div>
      </SectionWrapper>

      {/* What's Included per Discipline */}
      <SectionWrapper className="py-24 px-6 bg-bg-secondary">
        <div className="max-w-7xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent text-xs font-semibold uppercase tracking-[0.3em] mb-4 flex items-center gap-3"
          >
            <span className="w-6 h-px bg-accent" />
            Disciplines
          </motion.p>
          <AnimatedText
            text={"WHAT YOU GET\nBY DISCIPLINE."}
            className="font-display text-[clamp(2rem,5vw,4.5rem)] text-white mb-16"
          />

          <div className="grid md:grid-cols-2 gap-px bg-border">
            {disciplines.map((d, i) => {
              const Icon = d.icon;
              return (
                <motion.div
                  key={d.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-bg-card p-8 md:p-10 group hover:bg-bg-secondary transition-colors duration-300"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <Icon size={20} className="text-accent" />
                    <h3 className="font-semibold text-white text-base">{d.name}</h3>
                  </div>
                  <ul className="space-y-3">
                    {d.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-3 text-sm text-text-muted">
                        <span className="w-1 h-1 rounded-full bg-accent flex-shrink-0" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </SectionWrapper>

      {/* FAQ */}
      <SectionWrapper className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent text-xs font-semibold uppercase tracking-[0.3em] mb-4 flex items-center gap-3"
          >
            <span className="w-6 h-px bg-accent" />
            FAQs
          </motion.p>
          <AnimatedText
            text="COMMON\nQUESTIONS."
            className="font-display text-[clamp(2rem,5vw,4rem)] text-white mb-12"
          />
          {[
            {
              q: "Do I need to be experienced to work with you?",
              a: "Not at all. I coach complete beginners through seasoned competitors. Your starting point doesn't matter — your commitment does.",
            },
            {
              q: "How does the programming get delivered?",
              a: "Plans are delivered weekly via TrainingPeaks or a dedicated coaching app (included in your package). You'll always know exactly what to do and when.",
            },
            {
              q: "What if I miss workouts or life gets busy?",
              a: "That's real life — we build in flexibility. I adjust your plan on the fly so that missed sessions don't derail your progress.",
            },
            {
              q: "Can I do strength and endurance at the same time?",
              a: "Yes. In fact, the best performance comes from integrating both intelligently. That's exactly what Calvary Coaching is built for.",
            },
            {
              q: "Is there a contract or commitment?",
              a: "No long-term contracts. You pay month-to-month and can cancel anytime. Most athletes stay because the results speak for themselves.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="py-6 border-b border-border group"
            >
              <h4 className="font-semibold text-white mb-3 group-hover:text-accent transition-colors duration-200">
                {item.q}
              </h4>
              <p className="text-text-muted text-sm leading-relaxed">{item.a}</p>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* CTA */}
      <section className="py-24 px-6 text-center">
        <AnimatedText
          text={"APPLY\nTODAY."}
          className="font-display text-[clamp(3rem,8vw,7rem)] text-white mb-8"
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <Link
            href="/contact"
            className="inline-flex items-center px-10 py-4 bg-accent text-white text-sm font-semibold uppercase tracking-widest hover:bg-accent-hover transition-colors duration-300"
          >
            Start Your Application
          </Link>
        </motion.div>
      </section>
    </>
  );
}
