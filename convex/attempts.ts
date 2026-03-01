import { query } from "./_generated/server";
import { v } from "convex/values";
import { requireUser } from "./users";

export const getProblemSolveCount = query({
  args: {
    problemId: v.id("problems"),
  },
  handler: async (ctx, { problemId }) => {
    const user = await requireUser(ctx);
    const attempts = await ctx.db
      .query("attempts")
      .withIndex("by_problemId_solved", (q) =>
        q.eq("problemId", problemId).eq("solved", true),
      )
      .collect();
    return attempts.length;
  },
});
