import { cn } from "@/lib/utils";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardTitle } from "./ui/card";
import { problemStatus } from "@/data";
import { buttonVariants } from "./ui/button";
import Link from "next/link";
import { Problem } from "@/types";
const ProblemCard = ({ problem }: { problem: Problem }) => {
  const Icon = problemStatus[problem.status];
  return (
    <Card
      className="p-6 transition border hover:border-primary"
      key={problem._id}
    >
      <CardContent>
        <CardTitle className="text-lg font-bold flex justify-between items-center">
          <p>{problem.title}</p>{" "}
          {problem.status !== "not-started" && (
            <Badge
              className={cn(
                "",
                problem.status === "accepted" && "bg-green-500",
                problem.status === "attempted" && "bg-yellow-500",
              )}
            >
              <Icon />
            </Badge>
          )}
        </CardTitle>{" "}
        <Badge
          className={cn(
            "mt-2",
            problem.difficulty === "easy" && "bg-green-700",
            problem.difficulty === "medium" && "bg-yellow-700",
            problem.difficulty === "hard" && "bg-red-700",
          )}
        >
          {problem.difficulty}
        </Badge>
      </CardContent>{" "}
      <Link
        href={`/problems/${problem._id}`}
        className={
          buttonVariants({ variant: "secondary" }) + " text-right mt-2"
        }
      >
        {problem.status === "not-started" ? "Start" : "Review"}
      </Link>
    </Card>
  );
};

export default ProblemCard;
