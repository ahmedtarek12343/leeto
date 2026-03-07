"use client";

import { api } from "@/convex/_generated/api";
import { useQuery } from "convex/react";
import { motion } from "framer-motion";
import { Trophy, Medal, Zap, Loader2, Users } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const getRankBadge = (rank: number) => {
  if (rank === 1)
    return (
      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-yellow-300 to-yellow-600 shadow-[0_0_15px_rgba(250,204,21,0.4)] border border-yellow-200/50">
        <Trophy className="w-4 h-4 text-yellow-950" />
      </div>
    );
  if (rank === 2)
    return (
      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-neutral-300 to-neutral-500 shadow-[0_0_10px_rgba(203,213,225,0.3)] border border-neutral-600/50">
        <Medal className="w-4 h-4 text-neutral-900" />
      </div>
    );
  if (rank === 3)
    return (
      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-amber-600 to-amber-800 shadow-[0_0_10px_rgba(217,119,6,0.3)] border border-amber-500/50">
        <Medal className="w-4 h-4 text-amber-50" />
      </div>
    );
  return (
    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-black border border-neutral-800 font-bold text-neutral-400 text-sm">
      {rank}
    </div>
  );
};

const LeaderBoardShowcase = () => {
  const topUsers = useQuery(api.users.getTopUsers);

  if (topUsers === undefined) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-indigo-400 space-y-4 rounded-2xl border border-neutral-800 backdrop-blur-sm shadow-[0_0_30px_rgba(99,102,241,0.1)]">
        <Loader2 className="w-10 h-10 animate-spin" />
        <p className="animate-pulse font-medium">
          Assembling top performers...
        </p>
      </div>
    );
  }

  if (topUsers.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-neutral-400 space-y-4 rounded-2xl border border-neutral-800 shadow-xl backdrop-blur-sm">
        <Users className="w-12 h-12 text-neutral-600" />
        <p className="font-medium">
          No solvers yet. Be the first to claim a spot!
        </p>
      </div>
    );
  }

  return (
    <div className="backdrop-blur-2xl text-foreground rounded-2xl border border-neutral-800 shadow-2xl overflow-hidden bg-black/40">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent border-neutral-800/50">
            <TableHead className="w-24 text-center text-xs font-bold uppercase tracking-widest text-neutral-400 py-5">
              Rank
            </TableHead>
            <TableHead className="text-xs font-bold uppercase tracking-widest text-neutral-400 py-5">
              Challenger
            </TableHead>
            <TableHead className="text-right text-xs font-bold uppercase tracking-widest text-neutral-400 py-5 pr-8">
              <div className="flex items-center justify-end gap-2">
                <Zap className="w-4 h-4 text-amber-500 drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]" />
                <span>Solved</span>
              </div>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {topUsers.map((user, index) => (
            <motion.tr
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              key={user._id}
              className="group border-b border-neutral-800/50 hover:bg-neutral-900/40 transition-colors last:border-0"
            >
              <TableCell className="py-4">
                <div className="flex justify-center items-center">
                  {getRankBadge(index + 1)}
                </div>
              </TableCell>
              <TableCell className="py-4">
                <div className="flex items-center gap-4">
                  <div className="relative w-11 h-11 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-white shadow-lg overflow-hidden shrink-0 ring-2 ring-neutral-800 group-hover:ring-indigo-500/50 group-hover:shadow-[0_0_15px_rgba(99,102,241,0.4)] transition-all duration-300">
                    {user.imageURL ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={user.imageURL}
                        alt={user.name || "User"}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-lg">
                        {user.name?.charAt(0).toUpperCase() || "U"}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col">
                    <div className="font-semibold text-neutral-200 group-hover:text-indigo-400 transition-colors duration-300">
                      {user.name || "Anonymous Ghost"}
                    </div>
                  </div>
                </div>
              </TableCell>
              <TableCell className="text-right py-4 pr-8">
                <div className="inline-flex items-center justify-center min-w-[3.5rem] px-3 py-1.5 bg-black rounded-full text-indigo-300 font-bold border border-neutral-800 group-hover:bg-indigo-500/10 group-hover:border-indigo-500/30 group-hover:text-indigo-200 transition-all duration-300 shadow-inner">
                  {user.solvedProblems}
                </div>
              </TableCell>
            </motion.tr>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default LeaderBoardShowcase;
