import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { requireUser } from "./users";

export const getSolutionsByProblemId = query({
  args: { problemId: v.id("problems") },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx);
    if (!user) return null;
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

export const removeSolution = mutation({
  args: {
    solutionId: v.id("solutions"),
  },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx);
    if (!user) throw new Error("Unauthorized");
    const solution = await ctx.db.get(args.solutionId);
    if (!solution) throw new Error("Solution not found");
    if (solution.userId !== user._id) throw new Error("Unauthorized");
    await ctx.db.delete(args.solutionId);
    return solution;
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
    if (!user) throw new Error("Unauthorized");
    const solution = await ctx.db.insert("solutions", {
      problemId: args.problemId,
      userId: user._id,
      code: args.code,
      language: args.language,
    });
    return solution;
  },
});
