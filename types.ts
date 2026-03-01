import { Doc } from "./convex/_generated/dataModel";

export type Problem = Doc<"problems"> & { status: string; solved: boolean };
