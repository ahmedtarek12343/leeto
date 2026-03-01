"use client";

import { CheckIcon, ChevronDownIcon } from "lucide-react";
import { Dispatch, SetStateAction, useId, useState } from "react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";

interface SearchSelectorProps {
  chosenTopic: string;
  setChosenTopic: Dispatch<SetStateAction<string>>;
}

export default function SearchSelector({
  chosenTopic,
  setChosenTopic,
}: SearchSelectorProps) {
  const id = useId();
  const [open, setOpen] = useState<boolean>(false);
  const TOPICS = useQuery(api.problems.getTopics);

  return (
    <div className="*:not-first:mt-2">
      <Popover onOpenChange={setOpen} open={open}>
        <PopoverTrigger asChild>
          <Button
            aria-expanded={open}
            className="w-full justify-between border-input bg-background px-3 font-normal outline-none outline-offset-0 hover:bg-background focus-visible:outline-[3px]"
            id={id}
            role="combobox"
            variant="outline"
          >
            <span
              className={cn(
                "truncate",
                !chosenTopic && "text-muted-foreground",
              )}
            >
              {chosenTopic
                ? TOPICS?.find((topic) => topic === chosenTopic)
                : "Select topic"}
            </span>
            <ChevronDownIcon
              aria-hidden="true"
              className="shrink-0 text-muted-foreground/80"
              size={16}
            />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          align="start"
          className="w-full min-w-[var(--radix-popper-anchor-width)] border-input p-0"
        >
          <Command>
            <CommandInput placeholder="Search topic..." />
            <CommandList>
              <CommandEmpty>No topic found.</CommandEmpty>
              <CommandGroup>
                {TOPICS?.map((topic) => (
                  <CommandItem
                    key={topic}
                    onSelect={(currentValue) => {
                      setChosenTopic(
                        currentValue === chosenTopic ? "" : currentValue,
                      );
                      setOpen(false);
                    }}
                    value={topic}
                  >
                    {topic}
                    {chosenTopic === topic && (
                      <CheckIcon className="ml-auto" size={16} />
                    )}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
}
