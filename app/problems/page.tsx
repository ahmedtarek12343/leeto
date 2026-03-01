"use client";
import CustomPagination from "@/components/Pagination";
import ProblemCard from "@/components/ProblemCard";
import SearchSelector from "@/components/SearchSelector";
import StatusSelector from "@/components/StatusSelector";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { api } from "@/convex/_generated/api";
import type { Problem } from "@/types";
import { useQuery } from "convex/react";
import { Filter } from "lucide-react";
import { useState } from "react";

const ProblemPage = () => {
  const [type, setType] = useState<"all" | "blind75" | "top150">("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [difficulty, setDifficulty] = useState<
    "none" | "easy" | "medium" | "hard"
  >("none");
  const [chosenTopic, setChosenTopic] = useState<string>("");
  const [status, setStatus] = useState<string>("unsolved");
  const problems = useQuery(api.problems.getProblems, {
    listType: type,
    difficulty,
  }) as Problem[];

  const isLoading = problems === undefined;
  const problemsPerPage = 9;

  const filteredByTopics = chosenTopic
    ? problems?.filter((problem) => {
        return chosenTopic === problem.topic;
      })
    : problems;

  const filteredbySolves =
    status === "solved"
      ? filteredByTopics?.filter((problem) => problem.solved)
      : filteredByTopics?.filter((problem) => !problem.solved);

  const endIdx = problemsPerPage * currentPage;
  const startIdx = endIdx - problemsPerPage;
  const paginatedProblems = filteredbySolves?.slice(startIdx, endIdx);

  return (
    <div>
      <Sheet>
        <div className="w-full text-right">
          <SheetTrigger asChild>
            <Button>
              <Filter />
              Filters
            </Button>
          </SheetTrigger>
        </div>

        <SheetContent>
          <SheetHeader>
            <SheetTitle className="text-2xl font-bold mt-2">
              Filter your problems
            </SheetTitle>
            <SheetDescription>Choose your preferences</SheetDescription>
          </SheetHeader>
          <div className="p-6">
            <div className="mt-4 flex flex-col gap-2">
              <p>Difficulty</p>
              <div className="flex flex-col gap-4">
                <StatusSelector
                  difficulty={difficulty}
                  setDifficulty={setDifficulty}
                />
              </div>
            </div>
            <div className="mt-4 flex flex-col gap-2">
              <p>Topics</p>
              <div className="flex flex-col gap-4">
                <SearchSelector
                  chosenTopic={chosenTopic}
                  setChosenTopic={setChosenTopic}
                />
              </div>
            </div>
            <div className="mt-4 flex flex-col gap-2">
              <p>Lists</p>
              <div className="flex gap-2 w-full">
                <Button
                  variant={type === "blind75" ? "default" : "outline"}
                  onClick={() => {
                    setType("blind75");
                  }}
                  className="flex-1"
                >
                  Blind 75
                </Button>
                <Button
                  variant={type === "top150" ? "default" : "outline"}
                  onClick={() => {
                    setType("top150");
                  }}
                  className="flex-1"
                >
                  Top 150
                </Button>
                <Button
                  variant={type === "all" ? "default" : "outline"}
                  onClick={() => {
                    setType("all");
                  }}
                  className="flex-1"
                >
                  Both
                </Button>
              </div>
            </div>
            <div className="mt-4 flex flex-col gap-2">
              <p>Status</p>
              <div className="flex gap-2 w-full">
                <Button
                  variant={status === "solved" ? "default" : "outline"}
                  onClick={() => {
                    setStatus("solved");
                  }}
                  className="flex-1"
                >
                  Solved
                </Button>
                <Button
                  variant={status === "unsolved" ? "default" : "outline"}
                  onClick={() => {
                    setStatus("unsolved");
                  }}
                  className="flex-1"
                >
                  Unsolved
                </Button>
              </div>
            </div>
          </div>
          <SheetFooter>
            <Button
              onClick={() => {
                setType("all");
                setDifficulty("none");
                setChosenTopic("");
                setStatus("unsolved");
              }}
            >
              Reset
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        {isLoading &&
          Array.from({ length: 10 }).map((_, i) => (
            <Skeleton key={i} className="h-35" />
          ))}
        {paginatedProblems?.length === 0 && !isLoading && (
          <p>No problems found</p>
        )}
        {paginatedProblems?.map((problem) => (
          <ProblemCard key={problem._id} problem={problem} />
        ))}
      </div>
      <CustomPagination
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        totalPages={Math.ceil(filteredbySolves?.length / problemsPerPage)}
      />
    </div>
  );
};

export default ProblemPage;
