"use client";

import { motion } from "framer-motion";
import { Instagram } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";

// Placeholder grid — replace URLs with actual Instagram embed thumbnails
// or integrate with Instagram Basic Display API
const placeholderPosts = [
  { id: 1, aspect: "square" },
  { id: 2, aspect: "portrait" },
  { id: 3, aspect: "square" },
  { id: 4, aspect: "square" },
  { id: 5, aspect: "portrait" },
  { id: 6, aspect: "square" },
];

export default function InstagramFeed() {
  return (
    <SectionWrapper className="py-24 md:py-36 px-6 bg-bg-secondary">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-accent text-xs font-semibold uppercase tracking-[0.3em] mb-4 flex items-center gap-3"
            >
              <span className="w-6 h-px bg-accent" />
              Follow the Journey
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-display text-[clamp(2rem,5vw,4rem)] text-white"
            >
              @COLEBESTERFIELD
            </motion.h2>
          </div>

          <motion.a
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            href="https://instagram.com/colebesterfield"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-6 py-3 border border-white/20 text-white text-xs font-semibold uppercase tracking-widest hover:border-accent hover:text-accent transition-all duration-300 self-start md:self-auto"
          >
            <Instagram size={14} />
            Follow on Instagram
          </motion.a>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-px bg-border">
          {placeholderPosts.map((post, i) => (
            <motion.a
              key={post.id}
              href="https://instagram.com/colebesterfield"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="group relative aspect-square bg-bg-card overflow-hidden block"
            >
              {/* Placeholder content — replace with actual images */}
              <div className="w-full h-full flex items-center justify-center text-text-dim">
                <div className="text-center">
                  <Instagram size={24} className="mx-auto mb-2 opacity-20" />
                  <p className="text-xs opacity-30">Photo {post.id}</p>
                </div>
              </div>
              {/*
              <Image
                src={`/images/instagram-${post.id}.jpg`}
                alt={`Cole Besterfield Instagram post ${post.id}`}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              */}

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/20 transition-colors duration-300 flex items-center justify-center">
                <Instagram
                  size={28}
                  className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
