"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import AnimatedText from "@/components/ui/AnimatedText";
import SectionWrapper from "@/components/ui/SectionWrapper";

const timeline = [
  {
    year: "2019",
    title: "The Start",
    description:
      "I was out of shape, lacked energy, and knew something had to change. I started running — badly — and hit the gym for the first time with no idea what I was doing.",
  },
  {
    year: "2020",
    title: "Finding Structure",
    description:
      "I started learning about periodization, nutrition, and programming. My results started following the structure I put in place. First 5K race. First real PR in the gym.",
  },
  {
    year: "2021",
    title: "The Transformation",
    description:
      "Down 40 lbs, running sub-20 minute 5Ks, and squatting 315. I started getting asked — by a lot of people — what I was doing differently.",
  },
  {
    year: "2022",
    title: "First Hyrox",
    description:
      "Competed in my first Hyrox event and fell in love with the format. Started coaching friends casually while continuing to compete.",
  },
  {
    year: "2023",
    title: "Calvary Coaching",
    description:
      "Turned the passion into a coaching business. Built a methodology rooted in what actually worked for me and started applying it to athletes with diverse goals.",
  },
  {
    year: "Now",
    title: "Your Turn",
    description:
      "I have athletes in multiple countries tackling marathons, Hyrox podiums, PRs in the gym, and life-changing weight loss. What's your goal?",
  },
];

const values = [
  {
    number: "01",
    title: "Evidence-Based",
    description:
      "Programming grounded in sports science, not trends. Periodization, progressive overload, and recovery that actually work.",
  },
  {
    number: "02",
    title: "Athlete-First",
    description:
      "Your life comes first. Training fits around your schedule, not the other way around.",
  },
  {
    number: "03",
    title: "Real Accountability",
    description:
      "I'm not a chatbot or an app. I'm a coach who actually shows up for you.",
  },
  {
    number: "04",
    title: "Long Game",
    description:
      "We're not chasing quick fixes. We're building habits, strength, and fitness that last a lifetime.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-40 pb-24 px-6 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-accent text-xs font-semibold uppercase tracking-[0.3em] mb-6 flex items-center gap-3"
          >
            <span className="w-6 h-px bg-accent" />
            About Cole
          </motion.p>
          <AnimatedText
            text={"I COACH WHAT\nI'VE LIVED."}
            className="font-display text-[clamp(3rem,8vw,8rem)] text-white mb-8"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-text-muted text-lg max-w-2xl leading-relaxed"
          >
            Calvary Coaching exists because I went through the journey myself.
            I know what it feels like to be at the start — uncertain, untrained,
            and unsure if it&apos;s even possible. It is. And I&apos;ll show you how.
          </motion.p>
        </div>
      </section>

      {/* Story & Photo split */}
      <SectionWrapper className="py-24 px-6 bg-bg-secondary">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-text-muted text-base leading-relaxed mb-6">
              My name is Cole Besterfield. I grew up in [Your City] and spent most of
              my early twenties not thinking much about fitness. I was busy, stressed,
              and using food and sedentary habits as a coping mechanism.
            </p>
            <p className="text-text-muted text-base leading-relaxed mb-6">
              The turning point came when a photo of myself stopped me cold. I
              didn&apos;t recognize who I&apos;d become. That was the day everything changed.
            </p>
            <p className="text-text-muted text-base leading-relaxed mb-6">
              I started with a 30-minute jog that left me gasping. Then I read
              everything I could about running, nutrition, and strength training. I
              became obsessed — not with aesthetics, but with what my body was capable
              of becoming.
            </p>
            <p className="text-text-muted text-base leading-relaxed">
              Four years later I&apos;m a different person. Not just physically — mentally,
              emotionally, spiritually. Fitness changed everything for me, and Calvary
              Coaching is my way of paying that forward.
            </p>
          </div>

          {/* Photo placeholder */}
          <div className="relative aspect-[3/4] bg-bg-card flex items-center justify-center text-text-dim overflow-hidden">
            <div className="text-center">
              <div className="text-4xl mb-3">📸</div>
              <p className="text-sm">Replace with your photo</p>
              <p className="text-xs mt-1 text-text-dim">/images/cole-about.jpg</p>
            </div>
            {/* Uncomment with real image:
            <Image src="/images/cole-about.jpg" alt="Cole Besterfield" fill className="object-cover" />
            */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-bg-secondary to-transparent" />
          </div>
        </div>
      </SectionWrapper>

      {/* Timeline */}
      <SectionWrapper className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent text-xs font-semibold uppercase tracking-[0.3em] mb-4 flex items-center gap-3"
          >
            <span className="w-6 h-px bg-accent" />
            The Journey
          </motion.p>
          <AnimatedText
            text={"THE ROAD\nHERE."}
            className="font-display text-[clamp(2.5rem,6vw,5rem)] text-white mb-16"
          />

          <div className="space-y-0">
            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="grid md:grid-cols-[120px_1fr] gap-6 md:gap-16 py-8 border-b border-border group hover:border-accent/30 transition-colors duration-300"
              >
                <div className="font-display text-2xl text-accent/60 group-hover:text-accent transition-colors duration-300">
                  {item.year}
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-2">{item.title}</h3>
                  <p className="text-text-muted text-sm leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Values */}
      <SectionWrapper className="py-24 px-6 bg-bg-secondary">
        <div className="max-w-7xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent text-xs font-semibold uppercase tracking-[0.3em] mb-4 flex items-center gap-3"
          >
            <span className="w-6 h-px bg-accent" />
            How I Coach
          </motion.p>
          <AnimatedText
            text={"MY\nPHILOSOPHY."}
            className="font-display text-[clamp(2.5rem,6vw,5rem)] text-white mb-16"
          />

          <div className="grid md:grid-cols-2 gap-px bg-border">
            {values.map((v, i) => (
              <motion.div
                key={v.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-bg-card p-10 group hover:bg-bg-secondary transition-colors duration-300"
              >
                <span className="font-display text-4xl text-border group-hover:text-accent/20 transition-colors duration-300 block mb-6">
                  {v.number}
                </span>
                <h3 className="font-semibold text-white text-lg mb-3">{v.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">{v.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* CTA */}
      <section className="py-32 px-6 text-center">
        <AnimatedText
          text={"READY TO\nSTART?"}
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
            Apply for Coaching
          </Link>
        </motion.div>
      </section>
    </>
  );
}
