import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  handler: async (ctx) => {
    return await ctx.db.query("testimonials").order("asc").collect();
  },
});

export const listFeatured = query({
  handler: async (ctx) => {
    return await ctx.db
      .query("testimonials")
      .withIndex("by_featured", (q) => q.eq("featured", true))
      .collect();
  },
});

export const seed = mutation({
  handler: async (ctx) => {
    const existing = await ctx.db.query("testimonials").first();
    if (existing) return;

    const testimonials = [
      {
        name: "Jake M.",
        location: "Austin, TX",
        quote:
          "Cole's programming took me from a casual runner to finishing my first marathon. The attention to detail in every training block is unmatched.",
        achievement: "Completed first marathon — 3:42",
        category: "endurance",
        featured: true,
        order: 1,
      },
      {
        name: "Sarah K.",
        location: "Denver, CO",
        quote:
          "I signed up for Hyrox with zero idea what I was doing. Cole broke it down, built my base, and I finished in the top 30% of my age group.",
        achievement: "Top 30% Hyrox finish — first attempt",
        category: "hyrox",
        featured: true,
        order: 2,
      },
      {
        name: "Marcus T.",
        location: "Nashville, TN",
        quote:
          "In 6 months of working with Cole I hit a 405lb deadlift and lost 18 lbs. He keeps it real and holds you accountable without being a robot.",
        achievement: "405lb deadlift PR, -18 lbs",
        category: "strength",
        featured: true,
        order: 3,
      },
      {
        name: "Emily R.",
        location: "Phoenix, AZ",
        quote:
          "As a busy mom of two I needed a plan that fit my life. Cole built something sustainable and I've kept the weight off for over a year.",
        achievement: "-22 lbs, sustained for 12+ months",
        category: "general",
        featured: false,
        order: 4,
      },
      {
        name: "Dillon F.",
        location: "Atlanta, GA",
        quote:
          "Cole coached me to a 5k PR and then a half marathon PR in the same season. The periodization is legit — I was peaking at exactly the right time.",
        achievement: "5K: 19:48 | Half Marathon: 1:34",
        category: "endurance",
        featured: false,
        order: 5,
      },
      {
        name: "Amber L.",
        location: "Chicago, IL",
        quote:
          "Best investment in myself I've ever made. Cole doesn't just give you workouts — he educates you so you understand the why behind everything.",
        achievement: "First pull-up, 30 lbs down, energy through the roof",
        category: "strength",
        featured: true,
        order: 6,
      },
    ];

    for (const t of testimonials) {
      await ctx.db.insert("testimonials", t);
    }
  },
});
