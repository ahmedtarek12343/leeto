"use client";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { useQuery } from "convex/react";
import { Badge } from "./ui/badge";
import { Skeleton } from "./ui/skeleton";
import Link from "next/link";
import Timer from "./Timer";
const ProblemShowCase = ({ problemId }: { problemId: Id<"problems"> }) => {
  const problem = useQuery(api.problems.getProblemById, { problemId });
  const isLoading = problem === undefined;
  const solveCount = useQuery(api.attempts.getProblemSolveCount, { problemId });

  if (isLoading) {
    return <Skeleton className="h-35" />;
  }
  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">{problem.title}</h1>
      <Badge>{problem.difficulty}</Badge>
      <Link target="_blank" href={problem.link!}>
        Start the problem
      </Link>{" "}
      <Timer />
      <p>Solve Count: {solveCount}</p>
    </div>
  );
};

export default ProblemShowCase;
