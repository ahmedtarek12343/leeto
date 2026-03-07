import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import {
  ArrowRightIcon,
  TerminalIcon,
  BarChart3Icon,
  TimerIcon,
  BrainCircuitIcon,
  Code2Icon,
  TrophyIcon,
} from "lucide-react";

export default function Page() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-140px)] py-10">
      {/* Hero Section */}
      <div className="text-center space-y-8 max-w-4xl mx-auto relative z-10 px-4">
        {/* Glow behind text */}
        <div className="absolute top-1/2 left-1/2 -z-10 h-[300px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 opacity-50 blur-[100px]" />

        <div className="flex justify-center mb-6">
          <Badge
            variant="outline"
            className="px-3 py-1 text-sm bg-background/50 backdrop-blur-md border-primary/20 text-primary flex items-center gap-2"
          >
            <TrophyIcon className="w-4 h-4" />
            <span>Master coding interviews like never before</span>
          </Badge>
        </div>

        <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-br from-foreground to-foreground/70 drop-shadow-sm">
          Dominate{" "}
          <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-500">
            LeetCode
          </span>{" "}
          <br className="hidden sm:block" /> with precision.
        </h1>

        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Leeto is your ultimate companion for tracking problem solves,
          measuring execution speed, discovering patterns, and maintaining a
          history of your optimal solutions.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link href="/problems">
            <Button
              size="lg"
              className="h-14 px-8 text-lg font-medium rounded-xl shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all gap-2 group"
            >
              Start Practicing
              <ArrowRightIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
          <Link href="/analytics">
            <Button
              size="lg"
              variant="outline"
              className="h-14 px-8 text-lg font-medium rounded-xl bg-background/50 backdrop-blur-md border-border/50 hover:bg-muted/50 gap-2"
            >
              <BarChart3Icon className="w-5 h-5 text-muted-foreground" />
              View Analytics
            </Button>
          </Link>
        </div>
      </div>

      {/* Feature Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-32 w-full max-w-6xl z-10">
        <Card className="bg-card/40 backdrop-blur-xl border-border/40 hover:bg-muted/10 transition-colors shadow-sm group">
          <CardContent className="p-6 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
              <TimerIcon className="w-6 h-6 text-blue-500" />
            </div>
            <h3 className="text-xl font-bold">Speed Matters</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Track how long it takes you to solve each problem. Race against
              your own fastest times to build muscle memory.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card/40 backdrop-blur-xl border-border/40 hover:bg-muted/10 transition-colors shadow-sm group">
          <CardContent className="p-6 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Code2Icon className="w-6 h-6 text-emerald-500" />
            </div>
            <h3 className="text-xl font-bold">Solution Vault</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Never lose a clever approach again. Save and compare all your
              attempts and solutions in one centralized place.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card/40 backdrop-blur-xl border-border/40 hover:bg-muted/10 transition-colors shadow-sm group">
          <CardContent className="p-6 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
              <TerminalIcon className="w-6 h-6 text-purple-500" />
            </div>
            <h3 className="text-xl font-bold">Technique Mapping</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Label problems with techniques like Two Pointers or Sliding Window
              to understand what topics you struggle with most.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card/40 backdrop-blur-xl border-border/40 hover:bg-muted/10 transition-colors shadow-sm group">
          <CardContent className="p-6 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
              <BrainCircuitIcon className="w-6 h-6 text-amber-500" />
            </div>
            <h3 className="text-xl font-bold">Curated Lists</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Integrated with the patterns you need. Automatically track your
              completion of the Blind 75 and Top 150 lists.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
