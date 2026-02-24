import { query } from "./_generated/server";

export const getAllProblems = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("problems").collect();
  },
});

export const getBlind75 = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("problems")
      .withIndex("by_inBlind75", (q) => q.eq("inBlind75", true))
      .collect();
  },
});

export const getTop150 = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("problems")
      .withIndex("by_inTop150", (q) => q.eq("inTop150", true))
      .collect();
  },
});

export const getBoth = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("problems")
      .withIndex("by_inBoth", (q) => q.eq("inBoth", true))
      .collect();
  },
});
