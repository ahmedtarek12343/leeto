"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { formatTime } from "@/lib/utils";
import { Button } from "./ui/button";
import {
  ChevronDownIcon,
  ChevronUpIcon,
  ActivityIcon,
  TimerIcon,
  CheckCircle2Icon,
  XCircleIcon,
  MinusCircleIcon,
  BarChartIcon,
} from "lucide-react";
import { useState, useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const getStatusIcon = (status: string) => {
  const s = status.toLowerCase();
  if (s.includes("success") || s.includes("accepted") || s.includes("solved")) {
    return <CheckCircle2Icon className="w-3.5 h-3.5" />;
  }
  if (s.includes("fail") || s.includes("wrong") || s.includes("error")) {
    return <XCircleIcon className="w-3.5 h-3.5" />;
  }
  return <MinusCircleIcon className="w-3.5 h-3.5" />;
};

const getStatusBadgeVariant = (status: string) => {
  const s = status.toLowerCase();
  if (s.includes("success") || s.includes("accepted") || s.includes("solved")) {
    return "default";
  }
  if (s.includes("fail") || s.includes("wrong") || s.includes("error")) {
    return "destructive";
  }
  return "secondary";
};

const AnalyticsShowcase = () => {
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const analytics = useQuery(api.analytics.getAnalytics, {
    sortOrder,
  });

  const topicAverages = useMemo(() => {
    if (!analytics) return [];

    const topicStats: Record<string, { totalTime: number; count: number }> = {};

    analytics.forEach((attempt) => {
      if (attempt?.techniques && attempt.timeTaken) {
        attempt.techniques.forEach((tech) => {
          if (!topicStats[tech]) {
            topicStats[tech] = { totalTime: 0, count: 0 };
          }
          topicStats[tech].totalTime += attempt.timeTaken!;
          topicStats[tech].count += 1;
        });
      }
    });

    return Object.entries(topicStats)
      .map(([topic, stats]) => ({
        topic,
        averageTime: Math.round(stats.totalTime / stats.count),
      }))
      .sort((a, b) => b.averageTime - a.averageTime);
  }, [analytics]);

  return (
    <div className="w-full max-w-6xl mx-auto p-4 md:p-8 space-y-6">
      <Card className="border-border/40 shadow-sm bg-card/40 backdrop-blur-xl">
        <CardHeader>
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-primary/10 rounded-xl">
              <ActivityIcon className="w-6 h-6 text-primary" />
            </div>
            <div>
              <CardTitle className="text-2xl font-bold tracking-tight">
                Performance Analytics
              </CardTitle>
              <CardDescription className="text-muted-foreground mt-1">
                Track your problem-solving speed and outcomes over time.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-xl border border-border/50 overflow-hidden bg-background/50">
            <Table>
              <TableHeader className="bg-muted/30">
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-[30%] font-semibold">
                    Problem
                  </TableHead>
                  <TableHead className="w-[20%] font-semibold">
                    <div className="flex items-center">
                      <TimerIcon className="w-4 h-4 mr-2 text-muted-foreground" />
                      Time Taken
                      <Button
                        onClick={() => {
                          setSortOrder(sortOrder === "asc" ? "desc" : "asc");
                        }}
                        className="ml-2 h-8 w-8 text-muted-foreground hover:text-foreground transition-colors"
                        variant="ghost"
                        size="icon"
                      >
                        {sortOrder === "asc" ? (
                          <ChevronUpIcon className="w-4 h-4" />
                        ) : (
                          <ChevronDownIcon className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  </TableHead>
                  <TableHead className="w-[20%] font-semibold">
                    Status
                  </TableHead>
                  <TableHead className="text-right font-semibold">
                    Techniques
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {analytics === undefined ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <TableRow key={i}>
                      <TableCell>
                        <Skeleton className="h-6 w-[200px]" />
                      </TableCell>
                      <TableCell>
                        <Skeleton className="h-6 w-[80px]" />
                      </TableCell>
                      <TableCell>
                        <Skeleton className="h-6 w-[100px]" />
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Skeleton className="h-6 w-[60px]" />
                          <Skeleton className="h-6 w-[80px]" />
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : analytics === null || analytics.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={4}
                      className="h-40 text-center text-muted-foreground"
                    >
                      No analytics data available yet. Start solving problems to
                      track your progress!
                    </TableCell>
                  </TableRow>
                ) : (
                  analytics?.map((attempt) => (
                    <TableRow
                      key={attempt?._id}
                      className="group transition-colors hover:bg-muted/20"
                    >
                      <TableCell className="font-medium text-foreground">
                        {attempt?.problemName}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {attempt?.timeTaken
                          ? formatTime(attempt?.timeTaken)
                          : "N/A"}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            getStatusBadgeVariant(
                              attempt?.status || "Unknown",
                            ) as any
                          }
                          className="flex w-fit items-center gap-1.5 shadow-none font-medium capitalize"
                        >
                          {getStatusIcon(attempt?.status || "")}
                          {attempt?.status?.toLowerCase()}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex flex-wrap justify-end gap-1.5">
                          {attempt?.techniques &&
                          attempt.techniques.length > 0 ? (
                            attempt.techniques.map((tech, i) => (
                              <Badge
                                key={i}
                                variant="outline"
                                className="bg-background/50 whitespace-nowrap"
                              >
                                {tech}
                              </Badge>
                            ))
                          ) : (
                            <span className="text-xs text-muted-foreground">
                              None listed
                            </span>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Card className="border-border/40 shadow-sm bg-card/40 backdrop-blur-xl">
        <CardHeader>
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-primary/10 rounded-xl">
              <BarChartIcon className="w-6 h-6 text-primary" />
            </div>
            <div>
              <CardTitle className="text-xl font-bold tracking-tight">
                Average Time by Topic
              </CardTitle>
              <CardDescription className="text-muted-foreground mt-1">
                See which techniques take you the most time on average.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] w-full mt-2">
            {analytics === undefined ? (
              <Skeleton className="h-full w-full rounded-xl" />
            ) : topicAverages.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={topicAverages}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="var(--border)"
                  />
                  <XAxis
                    dataKey="topic"
                    fontSize={12}
                    stroke="var(--color-foreground)"
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) =>
                      value.length > 10 ? `${value.substring(0, 10)}...` : value
                    }
                  />
                  <YAxis
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `${Math.floor(value / 60)}m`}
                  />
                  <Tooltip
                    cursor={{ fill: "var(--muted)" }}
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="rounded-lg border bg-background p-3 shadow-sm">
                            <div className="flex flex-col gap-1">
                              <span className="text-[0.70rem] uppercase text-muted-foreground">
                                Topic
                              </span>
                              <span className="font-bold text-sm">
                                {payload[0].payload.topic}
                              </span>
                              <div className="mt-1 h-px w-full bg-border" />
                              <span className="text-[0.70rem] uppercase text-muted-foreground mt-1">
                                Average Time
                              </span>
                              <span className="font-bold text-sm text-primary">
                                {formatTime(payload[0].value as number)}
                              </span>
                            </div>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar
                    dataKey="averageTime"
                    fill="var(--primary)"
                    radius={[4, 4, 0, 0]}
                    maxBarSize={50}
                  />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full w-full flex items-center justify-center text-muted-foreground border rounded-xl bg-background/50 border-dashed">
                No topic data available to display chart.
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AnalyticsShowcase;
