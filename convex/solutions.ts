import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { requireUser } from "./users";

export const getSolutionsByProblemId = query({
  args: { problemId: v.id("problems") },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx);
    const solutions = await ctx.db
      .query("solutions")
      .withIndex("by_user_problem_id", (q) =>
        q.eq("userId", user._id).eq("problemId", args.problemId),
      )
      .order("desc")
      .collect();
    return solutions;
  },
});

export const createSolution = mutation({
  args: {
    problemId: v.id("problems"),
    code: v.string(),
    language: v.string(),
  },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx);
    const solution = await ctx.db.insert("solutions", {
      problemId: args.problemId,
      userId: user._id,
      code: args.code,
      language: args.language,
    });
    return solution;
  },
});
