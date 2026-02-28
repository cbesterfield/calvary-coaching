"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import SectionWrapper from "@/components/ui/SectionWrapper";
import AnimatedText from "@/components/ui/AnimatedText";

export default function StorySnippet() {
  return (
    <SectionWrapper className="py-24 md:py-36 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative aspect-[3/4] overflow-hidden"
        >
          {/* Replace src with your actual photo */}
          <div className="w-full h-full bg-bg-card flex items-center justify-center text-text-dim text-sm">
            <div className="text-center">
              <div className="w-16 h-16 border border-border rounded-full mx-auto mb-4 flex items-center justify-center text-2xl">
                📸
              </div>
              <p>Replace with your photo</p>
              <p className="text-xs mt-1">e.g. /images/cole-story.jpg</p>
            </div>
          </div>
          {/* Uncomment when you have an image:
          <Image
            src="/images/cole-story.jpg"
            alt="Cole Besterfield — Calvary Coaching"
            fill
            className="object-cover"
          />
          */}

          {/* Red accent corner */}
          <div className="absolute bottom-0 right-0 w-16 h-16 bg-accent" />
        </motion.div>

        {/* Text */}
        <div className="relative">
          {/* Red vertical accent line */}
          <div className="absolute -left-8 top-0 bottom-0 w-px bg-accent/30 hidden md:block" />

          <motion.p
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-accent text-xs font-semibold uppercase tracking-[0.3em] mb-6 flex items-center gap-3"
          >
            <span className="w-6 h-px bg-accent" />
            The Story
          </motion.p>

          <div className="overflow-hidden mb-6">
            <AnimatedText
              text={"FROM\nBEGINNER\nTO COMPETITOR."}
              className="font-display text-[clamp(2.5rem,6vw,5rem)] text-white"
              delay={0.15}
            />
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-text-muted text-base leading-relaxed mb-4"
          >
            I wasn&apos;t always an athlete. I used my own fitness transformation — the
            same struggles, the same early mornings, the same moments of doubt — to
            build a methodology that actually works for real people.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-text-muted text-base leading-relaxed mb-10"
          >
            Calvary Coaching isn&apos;t about quick fixes. It&apos;s about building something
            that lasts — through endurance running, strength, Hyrox, or whatever your
            goal demands.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <Link
              href="/about"
              className="inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-widest text-white hover:text-accent transition-colors duration-300 group"
            >
              Read My Story
              <span className="w-6 h-px bg-current group-hover:w-10 transition-all duration-300" />
            </Link>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
