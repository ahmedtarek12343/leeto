import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    name: v.string(),
    email: v.string(),
    clerkId: v.string(),
    solvedProblems: v.number(),
    imageURL: v.optional(v.string()),
  })
    .index("by_clerkId", ["clerkId"])
    .index("by_Solved_Problems", ["solvedProblems"]),
  userStats: defineTable({
    userId: v.id("users"),
    totalAttempts: v.number(),
    totalSolved: v.number(),
    totalTimeTaken: v.number(),
    totalDiscussions: v.number(),
    totalNotes: v.number(),
  }),
  problems: defineTable({
    leetcodeId: v.string(),
    title: v.string(),
    difficulty: v.string(),
    link: v.string(),
    techniques: v.array(v.string()),
    topic: v.string(),
    inBlind75: v.boolean(),
    inTop150: v.boolean(),
    inBoth: v.boolean(),
  })
    .index("by_topic", ["topic"])
    .index("by_inBlind75_difficulty", ["inBlind75", "difficulty"])
    .index("by_inBlind75", ["inBlind75"])
    .index("by_difficulty", ["difficulty"])
    .index("by_inTop150", ["inTop150"])
    .index("by_inTop150_difficulty", ["inTop150", "difficulty"]),
  attempts: defineTable({
    problemId: v.id("problems"),
    userId: v.id("users"),
    techniques: v.array(v.string()),
    solved: v.boolean(),
    attemptNumber: v.number(),
    timeTaken: v.number(), // in seconds
    status: v.union(
      v.literal("not-started"),
      v.literal("accepted"),
      v.literal("attempted"),
    ),
  })
    .index("by_problemId", ["problemId"])
    .index("by_userId", ["userId"])
    .index("by_problemId_userId", ["problemId", "userId"])
    .index("by_problemId_userId_solved", ["problemId", "userId", "solved"])
    .index("by_problemId_solved", ["problemId", "solved"]),
  solutions: defineTable({
    problemId: v.id("problems"),
    userId: v.id("users"),
    code: v.optional(v.string()),
    language: v.optional(v.string()),
  })
    .index("by_problemId", ["problemId"])
    .index("by_user_problem_id", ["userId", "problemId"]),
  discussions: defineTable({
    problemId: v.id("problems"),
    userId: v.id("users"),
    title: v.string(),
    content: v.string(),
    upvotes: v.number(),
    downvotes: v.number(),
  }).index("by_problemId", ["problemId"]),
  notes: defineTable({
    problemId: v.id("problems"),
    userId: v.id("users"),
    notes: v.array(v.string()),
  })
    .index("by_problemId", ["problemId"])
    .index("by_userId", ["userId"]),
});
