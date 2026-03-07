import { mutation, query } from "./_generated/server";
import { QueryCtx, MutationCtx } from "./_generated/server";

export const syncUser = mutation({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Unauthorized");
    }
    const user = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.tokenIdentifier))
      .unique();
    if (user !== null) {
      return user._id;
    }
    return await ctx.db.insert("users", {
      name: identity.name ?? "unknown",
      email: identity.email ?? "temp@mail.com",
      clerkId: identity.tokenIdentifier,
      solvedProblems: 0,
      imageURL: identity.pictureUrl ?? "/user.png",
    });
  },
});

export const getCurrentUser = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      return null;
    }

    const user = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.tokenIdentifier))
      .unique();
    return user;
  },
});

type Ctx = QueryCtx | MutationCtx;

export async function requireUser(ctx: Ctx) {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) throw new Error("Unauthorized");

  const user = await ctx.db
    .query("users")
    .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.tokenIdentifier))
    .unique();

  if (!user) throw new Error("User not found");

  return user;
}

export const addSolveCount = mutation({
  args: {},
  handler: async (ctx) => {
    const user = await requireUser(ctx);
    const newUser = await ctx.db.patch("users", user._id, {
      solvedProblems: user.solvedProblems + 1,
    });
    return newUser;
  },
});

export const getTopUsers = query({
  args: {},
  handler: async (ctx) => {
    const user = await requireUser(ctx);
    const topUsers = await ctx.db
      .query("users")
      .withIndex("by_Solved_Problems")
      .order("desc")
      .collect();
    return topUsers;
  },
});

