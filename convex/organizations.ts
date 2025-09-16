import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const create = mutation({
  args: {
    name: v.string(),
    domain: v.string(),
    settings: v.optional(v.object({
      defaultHourlyRate: v.optional(v.number()),
      currency: v.optional(v.string()),
      timezone: v.optional(v.string()),
    })),
  },
  handler: async (ctx, { name, domain, settings = {} }) => {
    return await ctx.db.insert("organizations", {
      name,
      domain,
      settings,
      createdAt: Date.now(),
    });
  },
});

export const getByDomain = query({
  args: { domain: v.string() },
  handler: async (ctx, { domain }) => {
    return await ctx.db
      .query("organizations")
      .withIndex("by_domain", (q) => q.eq("domain", domain))
      .first();
  },
});

export const getById = query({
  args: { id: v.id("organizations") },
  handler: async (ctx, { id }) => {
    return await ctx.db.get(id);
  },
});

export const update = mutation({
  args: {
    id: v.id("organizations"),
    name: v.optional(v.string()),
    settings: v.optional(v.object({
      defaultHourlyRate: v.optional(v.number()),
      currency: v.optional(v.string()),
      timezone: v.optional(v.string()),
    })),
  },
  handler: async (ctx, { id, ...updates }) => {
    return await ctx.db.patch(id, updates);
  },
});