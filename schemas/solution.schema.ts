import z from "zod";

export const solutionSchema = z.object({
  code: z.string().min(10, "Code must be at least 10 characters long"),
  language: z.enum(["JavaScript", "Python", "TypeScript", "Java", "C", "C++"]),
});
