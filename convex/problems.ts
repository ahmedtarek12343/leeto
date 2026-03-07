import { v } from "convex/values";
import { query } from "./_generated/server";
import { Doc, Id } from "./_generated/dataModel";
import { requireUser } from "./users";

export const getProblems = query({
  args: {
    listType: v.union(
      v.literal("all"),
      v.literal("blind75"),
      v.literal("top150"),
    ),
    difficulty: v.union(
      v.literal("none"),
      v.literal("easy"),
      v.literal("medium"),
      v.literal("hard"),
    ),
  },
  handler: async (ctx, { listType, difficulty }) => {
    const user = await ctx.auth.getUserIdentity();
    if (!user) {
      return [];
    }
    const currentUser = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", user?.tokenIdentifier))
      .unique();

    if (!currentUser) {
      return [];
    }

    let problems;
    if (listType === "all") {
      if (difficulty !== "none") {
        problems = await ctx.db
          .query("problems")
          .withIndex("by_difficulty", (q) => q.eq("difficulty", difficulty))
          .collect();
      } else {
        problems = await ctx.db.query("problems").collect();
      }
    }

    if (listType === "blind75") {
      if (difficulty !== "none") {
        problems = await ctx.db
          .query("problems")
          .withIndex("by_inBlind75_difficulty", (q) =>
            q.eq("inBlind75", true).eq("difficulty", difficulty),
          )
          .collect();
      } else {
        problems = await ctx.db
          .query("problems")
          .withIndex("by_inBlind75", (q) => q.eq("inBlind75", true))
          .collect();
      }
    }
    if (listType === "top150") {
      if (difficulty !== "none") {
        problems = await ctx.db
          .query("problems")
          .withIndex("by_inTop150_difficulty", (q) =>
            q.eq("inTop150", true).eq("difficulty", difficulty),
          )
          .collect();
      } else {
        problems = await ctx.db
          .query("problems")
          .withIndex("by_inTop150", (q) => q.eq("inTop150", true))
          .collect();
      }
    }

    const attemps = await ctx.db
      .query("attempts")
      .withIndex("by_userId", (q) => q.eq("userId", currentUser?._id))
      .collect();

    let attemptMap = {} as Record<Id<"problems">, Doc<"attempts">>;

    for (let attemp of attemps) {
      if (attemptMap[attemp.problemId] && !attemp.solved) {
        continue;
      }
      attemptMap[attemp.problemId] = attemp;
    }

    return problems?.map((problem) => {
      return {
        ...problem,
        status: attemptMap[problem._id]?.status ?? "not-started",
        solved: attemptMap[problem._id]?.solved ?? false,
      };
    });
  },
});

export const getTopics = query({
  args: {},
  handler: async (ctx) => {
    const problems = await ctx.db.query("problems").collect();
    return [...new Set(problems.map((problem) => problem.topic))];
  },
});

export const getProblemById = query({
  args: { problemId: v.id("problems") },
  handler: async (ctx, { problemId }) => {
    const user = await requireUser(ctx);
    const problem = await ctx.db.get(problemId);
    const attempt = await ctx.db
      .query("attempts")
      .withIndex("by_userId", (q) => q.eq("userId", user._id))
      .filter((q) => q.eq(q.field("problemId"), problemId))
      .first();

    return {
      ...problem,
      status: attempt?.status ?? "not-started",
      solved: attempt?.solved ?? false,
    };
  },
});
