import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    name: v.string(),
    email: v.string(),
    clerkId: v.string(),
    imageURL: v.optional(v.string()),
  }).index("by_clerkId", ["clerkId"]),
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
    .index("by_difficulty", ["difficulty"])
    .index("by_topic", ["topic"])
    .index("by_inBlind75", ["inBlind75"])
    .index("by_inTop150", ["inTop150"])
    .index("by_inBoth", ["inBoth"]),
});
