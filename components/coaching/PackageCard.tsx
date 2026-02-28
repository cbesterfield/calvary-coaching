"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface Package {
  name: string;
  tagline: string;
  price: number;
  billingPeriod: string;
  features: string[];
  highlighted: boolean;
}

interface PackageCardProps {
  pkg: Package;
  index: number;
}

export default function PackageCard({ pkg, index }: PackageCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "relative flex flex-col p-8 md:p-10 border transition-all duration-500 group",
        pkg.highlighted
          ? "border-accent bg-bg-card red-glow"
          : "border-border bg-bg-card hover:border-accent/40"
      )}
    >
      {pkg.highlighted && (
        <div className="absolute -top-px left-6 right-6 h-0.5 bg-accent" />
      )}

      {pkg.highlighted && (
        <span className="absolute top-4 right-4 px-3 py-1 bg-accent text-white text-xs font-semibold uppercase tracking-widest">
          Most Popular
        </span>
      )}

      <div className="mb-8">
        <h3 className="font-display text-3xl text-white mb-1">{pkg.name}</h3>
        <p className="text-text-muted text-sm">{pkg.tagline}</p>
      </div>

      <div className="mb-8 pb-8 border-b border-border">
        <div className="flex items-end gap-2">
          <span className="font-display text-5xl text-white">${pkg.price}</span>
          <span className="text-text-dim text-sm mb-2">/ {pkg.billingPeriod}</span>
        </div>
      </div>

      <ul className="space-y-3 flex-1 mb-10">
        {pkg.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-sm text-text-muted">
            <Check
              size={14}
              className={cn(
                "mt-0.5 flex-shrink-0",
                pkg.highlighted ? "text-accent" : "text-text-dim"
              )}
            />
            {feature}
          </li>
        ))}
      </ul>

      <Link
        href="/contact"
        className={cn(
          "w-full inline-flex items-center justify-center py-4 text-sm font-semibold uppercase tracking-widest transition-all duration-300",
          pkg.highlighted
            ? "bg-accent text-white hover:bg-accent-hover"
            : "border border-white/20 text-white hover:border-accent hover:text-accent"
        )}
      >
        Apply Now
      </Link>
    </motion.div>
  );
}
