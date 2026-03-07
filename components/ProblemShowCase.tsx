"use client";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { useMutation, useQuery } from "convex/react";
import { Badge } from "./ui/badge";
import { Skeleton } from "./ui/skeleton";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import Timer from "./Timer";
import { formatTime } from "@/lib/utils";
import { Problem } from "@/types";
import SolutionForm from "./SolutionForm";
import { useState } from "react";
import { Button } from "./ui/button";
import {
  TrophyIcon,
  ClockIcon,
  ActivityIcon,
  Code2Icon,
  PlusIcon,
  BookOpenIcon,
  MedalIcon,
  ExternalLinkIcon,
  TargetIcon,
  TrashIcon,
} from "lucide-react";
import { toast } from "sonner";
import NoteForm from "./NoteForm";

const getDifficultyVariant = (difficulty: string) => {
  const d = difficulty?.toLowerCase();
  if (d === "easy") return "default";
  if (d === "medium") return "secondary";
  if (d === "hard") return "destructive";
  return "outline";
};

const ProblemShowCase = ({ problemId }: { problemId: Id<"problems"> }) => {
  const problem = useQuery(api.problems.getProblemById, {
    problemId,
  }) as Problem;
  const removeSolution = useMutation(api.solutions.removeSolution);
  const isLoading = problem === undefined;
  const notes = useQuery(api.notes.getNotes, { problemId });
  const removeNote = useMutation(api.notes.removeNote);

  const solveCount = useQuery(api.attempts.getProblemSolveCount, { problemId });
  const fastestTime = useQuery(api.attempts.getFastestProblemTime, {
    problemId,
  });
  const solutions = useQuery(api.solutions.getSolutionsByProblemId, {
    problemId,
  });

  const [showSolutionForm, setShowSolutionForm] = useState(false);
  const [showNoteForm, setShowNoteForm] = useState(false);

  if (isLoading) {
    return (
      <div className="w-full max-w-6xl mx-auto p-4 md:p-8 space-y-6">
        <Skeleton className="h-12 w-1/3 mb-6" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <Skeleton className="lg:col-span-5 h-[400px] w-full rounded-xl" />
          <Skeleton className="lg:col-span-7 h-[400px] w-full rounded-xl" />
        </div>
      </div>
    );
  }

  const handleRemoveSolution = async (solutionId: Id<"solutions">) => {
    try {
      await removeSolution({ solutionId });
      toast.success("Solution removed successfully");
    } catch (error) {
      console.error("Error removing solution:", error);
      toast.error("Failed to remove solution");
    }
  };

  const handleRemoveNote = async (noteId: Id<"notes">) => {
    try {
      await removeNote({ noteId });
      toast.success("Note removed successfully");
    } catch (error) {
      console.error("Error removing note:", error);
      toast.error("Failed to remove note");
    }
  };

  if (!problem) return null;

  return (
    <div className="w-full max-w-6xl mx-auto p-4 md:p-6 space-y-6">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-2">
        <div className="flex items-start gap-4">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
                {problem.title}
              </h1>
              <a
                href={problem.link}
                target="_blank"
                rel="noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors flex items-center justify-center p-2 rounded-full hover:bg-muted"
                title="Open in LeetCode"
              >
                <ExternalLinkIcon className="w-5 h-5" />
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Badge
                variant={getDifficultyVariant(problem.difficulty) as any}
                className="text-xs uppercase tracking-wider py-0.5 select-none shadow-sm"
              >
                {problem.difficulty}
              </Badge>
              {problem.topic && (
                <Badge
                  variant="outline"
                  className="bg-background/50 text-muted-foreground flex items-center gap-1"
                >
                  <TargetIcon className="w-3 h-3" />
                  {problem.topic}
                </Badge>
              )}
              {problem.inBlind75 && (
                <Badge
                  variant="secondary"
                  className="bg-blue-500/10 text-blue-500 hover:bg-blue-500/20 shadow-none border-blue-500/20"
                >
                  Blind 75
                </Badge>
              )}
              {problem.inTop150 && (
                <Badge
                  variant="secondary"
                  className="bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 shadow-none border-emerald-500/20"
                >
                  Top 150
                </Badge>
              )}
            </div>
            {problem.techniques && problem.techniques.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {problem.techniques.map((t) => (
                  <span
                    key={t}
                    className="text-xs text-muted-foreground bg-muted/30 px-2 py-1 rounded-md border border-border/30"
                  >
                    {t}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Column: Timer & Stats */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <Card className="border-border/40 shadow-sm bg-card/40 backdrop-blur-xl overflow-hidden">
            <CardHeader className="bg-muted/20 pb-4">
              <div className="flex items-center gap-2">
                <ClockIcon className="w-5 h-5 text-primary" />
                <CardTitle className="text-lg">Practice Session</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <Timer problem={problem} />
            </CardContent>
          </Card>

          <div className="grid grid-cols-2 gap-4">
            <Card className="border-border/40 bg-card/40 hover:bg-muted/10 transition-colors shadow-sm">
              <CardContent className="p-4 flex flex-col items-center justify-center text-center h-32 gap-2">
                <ActivityIcon className="w-6 h-6 text-muted-foreground mb-1" />
                <p className="text-3xl font-bold tracking-tighter">
                  {solveCount !== undefined ? (
                    solveCount
                  ) : (
                    <Skeleton className="h-8 w-12" />
                  )}
                </p>
                <p className="text-xs text-muted-foreground uppercase tracking-widest font-medium">
                  Solve Count
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/40 bg-card/40 hover:bg-muted/10 transition-colors shadow-sm relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 to-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardContent className="p-4 flex flex-col items-center justify-center text-center h-32 gap-2 relative z-10">
                <TrophyIcon className="w-6 h-6 text-yellow-500 mb-1" />
                <p className="text-xl font-bold tracking-tight text-foreground">
                  {fastestTime ? formatTime(fastestTime) : "--:--"}
                </p>
                <p className="text-xs text-muted-foreground uppercase tracking-widest font-medium">
                  Fastest Time
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Right Column: Solutions */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <Card className="border-border/40 shadow-sm bg-card/40 backdrop-blur-xl flex-1 flex flex-col">
            <CardHeader className="bg-muted/20 flex flex-row items-center justify-between pb-4">
              <div className="flex items-center gap-2 mt-1.5">
                <Code2Icon className="w-5 h-5 text-primary" />
                <CardTitle className="text-xl">Your Solutions</CardTitle>
              </div>
              <Button
                size="sm"
                className="shadow-sm"
                onClick={() => setShowSolutionForm(true)}
              >
                <PlusIcon className="w-4 h-4 mr-1.5" />
                Submit
              </Button>
            </CardHeader>
            <CardContent className="p-0 flex-1">
              {solutions === undefined ? (
                <div className="p-6 space-y-4">
                  <Skeleton className="h-24 w-full rounded-xl" />
                  <Skeleton className="h-24 w-full rounded-xl" />
                </div>
              ) : solutions?.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-48 sm:h-64 text-center p-6 text-muted-foreground">
                  <MedalIcon className="w-12 h-12 mb-4 text-muted-foreground/30" />
                  <p className="font-semibold text-foreground/80">
                    No solutions yet
                  </p>
                  <p className="text-sm mt-1 max-w-sm">
                    Submit your first solution to keep track of your approaches
                    and implementation history.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-border/50 max-h-[500px] overflow-y-auto">
                  {solutions?.map((solution, idx) => (
                    <div
                      key={solution._id}
                      className="p-5 hover:bg-muted/10 transition-colors group"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <Badge
                          variant="outline"
                          className="bg-background/80 font-mono text-xs"
                        >
                          {solution.language || "text"}
                        </Badge>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-muted-foreground font-medium">
                            Attempt #{solutions.length - idx}
                          </span>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleRemoveSolution(solution._id)}
                          >
                            <TrashIcon className="w-4 h-4 mr-1.5" />
                          </Button>
                        </div>
                      </div>
                      <div className="bg-muted/30 rounded-lg p-4 overflow-x-auto border border-border/40 font-mono text-sm shadow-inner group-hover:bg-muted/40 transition-colors">
                        <pre className="text-muted-foreground">
                          <code>{solution.code}</code>
                        </pre>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {showSolutionForm && (
            <SolutionForm
              problemId={problemId}
              showSolutionForm={showSolutionForm}
              setShowSolutionForm={setShowSolutionForm}
            />
          )}
        </div>
      </div>{" "}
      <h1 className="text-2xl font-bold tracking-tight mt-6 mb-3">Notes: </h1>
      {notes?.length === 0 ? (
        <p>No notes yet</p>
      ) : (
        notes?.map((note) => (
          <Card>
            <CardContent className="flex items-center justify-between">
              <p className="mb-2">{note.body}</p>{" "}
              <Button
                variant="ghost"
                onClick={() => handleRemoveNote(note._id)}
              >
                <TrashIcon className="w-4 h-4 mr-1.5" />
              </Button>
            </CardContent>
          </Card>
        ))
      )}
      <Button onClick={() => setShowNoteForm(true)}>
        <PlusIcon className="w-4 h-4 mr-1.5" />
        Add Note
      </Button>
      {showNoteForm && (
        <NoteForm
          problemId={problemId}
          showNoteForm={showNoteForm}
          setShowNoteForm={setShowNoteForm}
        />
      )}
    </div>
  );
};

export default ProblemShowCase;
