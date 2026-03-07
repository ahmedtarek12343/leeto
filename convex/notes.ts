import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
import { requireUser } from "./users";

export const AddNote = mutation({
  args: {
    body: v.string(),
    problemId: v.id("problems"),
  },
  handler: async (ctx, { body, problemId }) => {
    const user = await requireUser(ctx);
    if (!user) {
      throw new Error("User not found");
    }
    ctx.db.insert("notes", {
      body,
      problemId,
      userId: user._id,
    });
  },
});

export const removeNote = mutation({
  args: {
    noteId: v.id("notes"),
  },
  handler: async (ctx, { noteId }) => {
    const user = await requireUser(ctx);
    if (!user) {
      throw new Error("User not found");
    }
    ctx.db.delete("notes", noteId);
  },
});

export const getNotes = query({
  args: {
    problemId: v.id("problems"),
  },
  handler: async (ctx, { problemId }) => {
    const user = await requireUser(ctx);
    if (!user) {
      return null;
    }
    const notes = await ctx.db
      .query("notes")
      .withIndex("by_problemId_userId", (q) =>
        q.eq("problemId", problemId).eq("userId", user._id),
      )
      .collect();
    if (!notes) {
      return null;
    }
    return notes;
  },
});
