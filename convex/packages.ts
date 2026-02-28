import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const listActive = query({
  handler: async (ctx) => {
    return await ctx.db
      .query("packages")
      .withIndex("by_active", (q) => q.eq("active", true))
      .collect();
  },
});

export const seed = mutation({
  handler: async (ctx) => {
    const existing = await ctx.db.query("packages").first();
    if (existing) return;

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
        active: true,
        order: 1,
      },
      {
        name: "Performance",
        tagline: "For athletes chasing a specific goal",
        price: 249,
        billingPeriod: "month",
        category: "endurance",
        features: [
          "Everything in Foundation",
          "Event-specific programming (running, Hyrox, etc.)",
          "Bi-weekly video check-in calls",
          "Race/event strategy & taper planning",
          "Real-time plan adjustments",
          "Priority messaging response",
        ],
        highlighted: true,
        active: true,
        order: 2,
      },
      {
        name: "Elite",
        tagline: "For those who want the full coaching experience",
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
          "Quarterly in-depth performance review",
        ],
        highlighted: false,
        active: true,
        order: 3,
      },
    ];

    for (const p of packages) {
      await ctx.db.insert("packages", p);
    }
  },
});
