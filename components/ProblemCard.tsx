import { cn } from "@/lib/utils";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardTitle } from "./ui/card";
import { buttonVariants } from "./ui/button";
import { Link } from "next-view-transitions";
import { Problem } from "@/types";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { CheckCircle, Hourglass } from "lucide-react";
const ProblemCard = ({ problem }: { problem: Problem }) => {
  const isSolved = useQuery(api.attempts.checkProblemSolved, {
    problemId: problem._id,
  });
  return (
    <Card
      className="p-6 transition border hover:border-primary"
      key={problem._id}
    >
      <CardContent>
        <CardTitle className="text-lg font-bold flex justify-between items-center">
          <p>{problem.title}</p>{" "}
          {isSolved && (
            <Badge className="bg-green-500">
              <CheckCircle />
            </Badge>
          )}
          {problem.status !== "not-started" && !isSolved && (
            <Badge className="bg-yellow-500">
              <Hourglass />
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
          buttonVariants({ variant: "secondary" }) + " text-right mt-auto"
        }
      >
        {problem.status === "not-started" ? "Start" : "Review"}
      </Link>
    </Card>
  );
};

export default ProblemCard;
