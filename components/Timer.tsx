import { useRef, useState } from "react";
import { Button } from "./ui/button";

const Timer = () => {
  const [seconds, setSeconds] = useState(0);
  const [started, setStarted] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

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
  };

  return (
    <div>
      <div className="flex gap-4">
        <Button
          onClick={() => {
            startTimer();
            setStarted(!started);
          }}
        >
          {started ? "Stop" : "Start"}
        </Button>
        <Button onClick={resetTimer}>Reset</Button>
      </div>
      <p className="text-2xl">
        {`${Math.floor(seconds / 3600)}`.padStart(2, "0")}:
        {`${Math.floor((seconds % 3600) / 60)}`.padStart(2, "0")}:
        {`${seconds % 60}`.padStart(2, "0")}
      </p>
    </div>
  );
};

export default Timer;
