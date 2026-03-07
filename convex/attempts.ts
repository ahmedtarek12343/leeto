import { mutation, query } from "./_generated/server";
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

export const checkProblemSolved = query({
  args: {
    problemId: v.id("problems"),
  },
  handler: async (ctx, { problemId }) => {
    const user = await requireUser(ctx);
    const attempt = await ctx.db
      .query("attempts")
      .withIndex("by_problemId_userId_solved", (q) =>
        q.eq("problemId", problemId).eq("userId", user._id).eq("solved", true),
      )
      .first();
    return !!attempt;
  },
});

export const getProblemAttempts = query({
  args: {
    problemId: v.id("problems"),
  },
  handler: async (ctx, { problemId }) => {
    const user = await requireUser(ctx);
    const attempts = await ctx.db
      .query("attempts")
      .withIndex("by_problemId_userId", (q) =>
        q.eq("problemId", problemId).eq("userId", user._id),
      )
      .collect();
    return attempts;
  },
});

export const AddProblemAttempt = mutation({
  args: {
    problem: v.object({
      problemId: v.id("problems"),
      techniques: v.array(v.string()),
      status: v.union(
        v.literal("not-started"),
        v.literal("accepted"),
        v.literal("attempted"),
      ),
      attemptNumber: v.number(),
      timeTaken: v.number(),
      solved: v.boolean(),
    }),
  },
  handler: async (ctx, { problem }) => {
    const user = await requireUser(ctx);
    if (problem.solved) {
      const attempt = await ctx.db
        .query("attempts")
        .withIndex("by_problemId_userId_solved", (q) =>
          q
            .eq("problemId", problem.problemId)
            .eq("userId", user._id)
            .eq("solved", true),
        )
        .first();
      if (!attempt) {
        await ctx.db.patch("users", user._id, {
          solvedProblems: user.solvedProblems + 1,
        });
      }
    }
    await ctx.db.insert("attempts", {
      problemId: problem.problemId,
      userId: user._id,
      solved: problem.solved,
      techniques: problem.techniques,
      attemptNumber: problem.attemptNumber,
      timeTaken: problem.timeTaken,
      status: problem.status,
    });
  },
});

export const getFastestProblemTime = query({
  args: {
    problemId: v.id("problems"),
  },
  handler: async (ctx, { problemId }) => {
    const user = await requireUser(ctx);
    const attempts = await ctx.db
      .query("attempts")
      .withIndex("by_problemId_userId_solved", (q) =>
        q.eq("problemId", problemId).eq("userId", user._id).eq("solved", true),
      )
      .collect();
    if (attempts.length === 0) {
      return null;
    }
    const fastestAttempt = attempts.reduce((prev, current) => {
      return prev.timeTaken < current.timeTaken ? prev : current;
    });
    return fastestAttempt.timeTaken;
  },
});
