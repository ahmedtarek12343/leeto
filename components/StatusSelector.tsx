import { Dispatch, SetStateAction, useId } from "react";

import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

function StatusDot({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="currentColor"
      height="8"
      viewBox="0 0 8 8"
      width="8"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="4" cy="4" r="4" />
    </svg>
  );
}

export default function StatusSelector({
  difficulty,
  setDifficulty,
}: {
  difficulty: string;
  setDifficulty: Dispatch<SetStateAction<"none" | "easy" | "medium" | "hard">>;
}) {
  const id = useId();
  const arr = [
    { diff: "none", color: "text-gray-500" },
    { diff: "easy", color: "text-green-500" },
    { diff: "medium", color: "text-amber-500" },
    { diff: "hard", color: "text-red-500" },
  ];
  return (
    <div className="*:not-first:mt-2">
      <Select
        value={difficulty}
        onValueChange={(value) =>
          setDifficulty(value as "none" | "easy" | "medium" | "hard")
        }
      >
        <SelectTrigger
          className="[&>span]:flex [&>span]:items-center [&>span]:gap-2 [&>span_svg]:shrink-0 w-full"
          id={id}
        >
          <SelectValue placeholder="Select status" />
        </SelectTrigger>
        <SelectContent className="[&_*[role=option]>span>svg]:shrink-0 [&_*[role=option]>span>svg]:text-muted-foreground/80 [&_*[role=option]>span]:start-auto [&_*[role=option]>span]:end-2 [&_*[role=option]>span]:flex [&_*[role=option]>span]:items-center [&_*[role=option]>span]:gap-2 [&_*[role=option]]:ps-2 [&_*[role=option]]:pe-8">
          {arr.map((item) => (
            <SelectItem key={item.diff} value={item.diff}>
              <span className="flex items-center gap-2">
                <StatusDot className={item.color} />
                <span className="truncate">{item.diff}</span>
              </span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
