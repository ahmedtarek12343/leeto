import { v } from "convex/values";
import { query } from "./_generated/server";
import { requireUser } from "./users";

export const getAnalytics = query({
  args: {
    sortOrder: v.union(v.literal("asc"), v.literal("desc")),
  },
  handler: async (ctx, { sortOrder }) => {
    const user = await requireUser(ctx);
    const attempts = await ctx.db
      .query("attempts")
      .withIndex("by_userId", (q) => q.eq("userId", user._id))
      .collect();
    if (sortOrder === "desc") {
      attempts.sort((a, b) => b.timeTaken - a.timeTaken);
    } else {
      attempts.sort((a, b) => a.timeTaken - b.timeTaken);
    }

    return Promise.all(
      attempts.map(async (attempt) => {
        const problem = await ctx.db.get("problems", attempt.problemId);
        if (!problem) return;
        return {
          ...attempt,
          problemName: problem.title,
        };
      }),
    );
  },
});
