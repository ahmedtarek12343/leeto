"use client";
import { useRef, useState } from "react";
import { Button, buttonVariants } from "./ui/button";
import Link from "next/link";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Skeleton } from "./ui/skeleton";
import { Pause, Play, RotateCcw } from "lucide-react";
import { Problem } from "@/types";
import { formatTime } from "@/lib/utils";
import { toast } from "sonner";

const Timer = ({ problem }: { problem: Problem }) => {
  const [seconds, setSeconds] = useState(0);
  const [started, setStarted] = useState(false);
  const [problemStarted, setProblemStarted] = useState(false);
  const [showAcceptedModal, setShowAcceptedModal] = useState(false);
  const [showGiveUpModal, setShowGiveUpModal] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const addProblemAttempt = useMutation(api.attempts.AddProblemAttempt);
  const attempts = useQuery(api.attempts.getProblemAttempts, {
    problemId: problem._id,
  });

  if (attempts === undefined) {
    return <Skeleton className="h-35" />;
  }

  const startTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
      return;
    }
    timerRef.current = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
  };

  const resetTimer = () => {
    setSeconds(0);
    setStarted(false);
    clearInterval(timerRef.current!);
    timerRef.current = null;
    setProblemStarted(false);
  };

  const handleAccepted = async () => {
    setShowAcceptedModal(true);
    try {
      await addProblemAttempt({
        problem: {
          problemId: problem._id,
          techniques: problem.techniques,
          status: "accepted",
          attemptNumber: attempts?.length + 1,
          timeTaken: seconds,
          solved: true,
        },
      });
      toast.success("Good job! Keep it up");
    } catch (error) {
      toast.error("Something went wrong");
      console.log(error);
    }
    resetTimer();
  };

  const handleGiveUp = async () => {
    setShowGiveUpModal(true);
    try {
      await addProblemAttempt({
        problem: {
          problemId: problem._id,
          techniques: problem.techniques,
          status: "attempted",
          attemptNumber: attempts?.length + 1,
          timeTaken: seconds,
          solved: false,
        },
      });
      toast.success("It's ok, you will get it next time");
    } catch (error) {
      toast.error("Something went wrong");
      console.error(error);
    }
    resetTimer();
  };

  return (
    <div>
      <p className="text-4xl font-bold p-4 rounded-full inline-block border mt-6">
        {formatTime(seconds)}
      </p>{" "}
      {problemStarted && (
        <div className="flex gap-4 w-[200px] mt-4">
          <Button
            onClick={() => {
              startTimer();
              setStarted(!started);
            }}
            className="flex-1"
          >
            {started ? <Pause /> : <Play />}
          </Button>
          <Button onClick={resetTimer} className="flex-1">
            <RotateCcw />
          </Button>
        </div>
      )}
      <div className="mt-6">
        {!problemStarted && (
          <Link
            href={problem.link}
            onClick={() => {
              setProblemStarted(true);
              startTimer();
              setStarted(true);
            }}
            className={buttonVariants({ variant: "outline" }) + " w-full"}
            target="_blank"
          >
            Go to Problem
          </Link>
        )}
      </div>
      <div className="mt-4">
        <p className="text-sm text-muted-foreground">
          Note: Once you open the problem link the timer will start, you can
          control it using the buttons above.
        </p>
      </div>
      {problemStarted && (
        <div className="flex gap-2 items-center mt-6 w-full">
          <Button
            onClick={handleAccepted}
            className="bg-green-700 flex-1 hover:bg-green-800"
          >
            ✓ Accepted
          </Button>
          <Button
            onClick={handleGiveUp}
            className="bg-red-700 flex-1 hover:bg-red-800"
          >
            ✗ Give up
          </Button>
        </div>
      )}
    </div>
  );
};

export default Timer;
