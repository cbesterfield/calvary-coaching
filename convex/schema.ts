import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  inquiries: defineTable({
    name: v.string(),
    email: v.string(),
    phone: v.optional(v.string()),
    goal: v.string(), // "endurance" | "strength" | "hyrox" | "general"
    experience: v.optional(v.string()),
    message: v.string(),
    status: v.string(), // "new" | "contacted" | "client" | "closed"
    createdAt: v.number(),
  }).index("by_status", ["status"]),

  testimonials: defineTable({
    name: v.string(),
    location: v.optional(v.string()),
    quote: v.string(),
    achievement: v.string(),
    imageUrl: v.optional(v.string()),
    category: v.string(), // "endurance" | "strength" | "hyrox" | "general"
    featured: v.boolean(),
    order: v.number(),
  }).index("by_featured", ["featured"]),

  packages: defineTable({
    name: v.string(),
    tagline: v.string(),
    price: v.number(),
    billingPeriod: v.string(), // "month" | "3 months" | "6 months"
    category: v.string(), // "endurance" | "strength" | "hyrox" | "elite"
    features: v.array(v.string()),
    highlighted: v.boolean(),
    active: v.boolean(),
    order: v.number(),
  }).index("by_active", ["active"]),
});
