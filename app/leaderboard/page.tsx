import LeaderBoardShowcase from "@/components/LeaderBoardShowcase";
import { Trophy } from "lucide-react";

const LeaderBoardPage = () => {
  return (
    <div className="min-h-screen p-6 md:p-12 text-slate-100">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-yellow-500/10 rounded-2xl ring-1 ring-yellow-500/30 mb-2">
            <Trophy className="w-8 h-8 text-yellow-500" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
            Global Leaderboard
          </h1>
          <p className="text-slate-400 max-w-2xl text-lg">
            See how you stack up against the best coders in the community. Solve
            more problems to climb the ranks.
          </p>
        </div>

        <LeaderBoardShowcase />
      </div>
    </div>
  );
};

export default LeaderBoardPage;
