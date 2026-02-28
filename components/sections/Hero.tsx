"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Video / Image */}
      <div className="absolute inset-0 z-0">
        {/* Placeholder gradient — replace with actual video/image from Instagram */}
        <div className="w-full h-full bg-gradient-to-br from-neutral-900 via-neutral-950 to-black" />

        {/* Uncomment below and replace src when you have a video file */}
        {/*
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
          poster="/images/hero-poster.jpg"
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
        */}

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-bg-primary/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-bg-primary/60 to-transparent" />
      </div>

      {/* Red accent glow */}
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-accent text-xs font-semibold uppercase tracking-[0.3em] mb-6 flex items-center gap-3"
          >
            <span className="w-8 h-px bg-accent" />
            Online Coaching
          </motion.p>

          {/* Main Headline */}
          <div className="overflow-hidden mb-4">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
              className="font-display text-[clamp(4rem,11vw,9rem)] text-white leading-none"
            >
              TRAIN
            </motion.h1>
          </div>
          <div className="overflow-hidden mb-4">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
              className="font-display text-[clamp(4rem,11vw,9rem)] text-accent leading-none"
            >
              HARDER.
            </motion.h1>
          </div>
          <div className="overflow-hidden mb-8">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
              className="font-display text-[clamp(4rem,11vw,9rem)] text-white leading-none"
            >
              LIVE STRONGER.
            </motion.h1>
          </div>

          {/* Sub text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.75 }}
            className="text-text-muted text-base md:text-lg max-w-xl leading-relaxed mb-10"
          >
            Online coaching for endurance running, strength training, and Hyrox
            — built on real results and a coach who&apos;s done it himself.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="flex flex-wrap gap-4"
          >
            <Link
              href="/contact"
              className="inline-flex items-center px-8 py-4 bg-accent text-white text-sm font-semibold uppercase tracking-widest hover:bg-accent-hover transition-colors duration-300"
            >
              Apply Now
            </Link>
            <Link
              href="/coaching"
              className="inline-flex items-center px-8 py-4 border border-white/30 text-white text-sm font-semibold uppercase tracking-widest hover:border-white transition-colors duration-300"
            >
              View Packages
            </Link>
          </motion.div>
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="absolute bottom-12 right-6 hidden lg:flex gap-10"
        >
          {[
            { value: "50+", label: "Athletes Coached" },
            { value: "3", label: "Disciplines" },
            { value: "100%", label: "Online" },
          ].map((stat) => (
            <div key={stat.label} className="text-right">
              <div className="font-display text-3xl text-accent">{stat.value}</div>
              <div className="text-xs text-text-dim uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-dim"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
