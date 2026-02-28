"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import AnimatedText from "@/components/ui/AnimatedText";

export default function CtaBanner() {
  return (
    <section className="relative py-32 md:py-48 px-6 overflow-hidden bg-bg-primary">
      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] bg-accent/8 rounded-full blur-[160px]" />
      </div>

      {/* Red accent lines */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent to-transparent" />

      <div className="max-w-5xl mx-auto text-center relative">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-accent text-xs font-semibold uppercase tracking-[0.3em] mb-8 flex items-center justify-center gap-3"
        >
          <span className="w-6 h-px bg-accent" />
          Limited Spots Available
          <span className="w-6 h-px bg-accent" />
        </motion.p>

        <AnimatedText
          text={"READY TO\nTRANSFORM?"}
          className="font-display text-[clamp(3.5rem,10vw,9rem)] text-white mb-8"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-text-muted text-base md:text-lg max-w-xl mx-auto leading-relaxed mb-12"
        >
          I only take on a limited number of athletes at a time. Fill out the
          application and let&apos;s see if we&apos;re a good fit.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.55 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-10 py-4 bg-accent text-white text-sm font-semibold uppercase tracking-widest hover:bg-accent-hover transition-colors duration-300"
          >
            Apply for Coaching
          </Link>
          <Link
            href="/coaching"
            className="inline-flex items-center justify-center px-10 py-4 border border-white/20 text-white text-sm font-semibold uppercase tracking-widest hover:border-white/50 transition-colors duration-300"
          >
            See Packages
          </Link>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7 }}
          className="mt-16 flex items-center justify-center gap-10 text-text-dim"
        >
          {[
            "No long-term contracts",
            "Cancel anytime",
            "First week free",
          ].map((badge, i) => (
            <span key={i} className="flex items-center gap-2 text-xs uppercase tracking-widest">
              <span className="w-1 h-1 rounded-full bg-accent" />
              {badge}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
