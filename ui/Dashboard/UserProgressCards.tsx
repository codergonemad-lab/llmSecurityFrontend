import { CheckCircle, Clock, Award, Trophy } from "lucide-react";

interface UserProgressCardsProps {
  completedQuestions: number;
  remainingQuestions: number;
  engineerLevel: "Beginner" | "Intermediate" | "Expert";
  globalRank: number;
}

export default function UserProgressCards({
  completedQuestions,
  remainingQuestions,
  engineerLevel,
  globalRank,
}: UserProgressCardsProps) {
  const totalQuestions = completedQuestions + remainingQuestions;
  const completionPercentage =
    totalQuestions > 0
      ? Math.round((completedQuestions / totalQuestions) * 100)
      : 0;

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Beginner":
        return "text-emerald-700 dark:text-emerald-300 bg-gradient-to-br from-emerald-50 to-green-100 dark:from-emerald-900/30 dark:to-green-900/20 border-emerald-200 dark:border-emerald-700/50";
      case "Intermediate":
        return "text-amber-700 dark:text-amber-300 bg-gradient-to-br from-amber-50 to-orange-100 dark:from-amber-900/30 dark:to-orange-900/20 border-amber-200 dark:border-amber-700/50";
      case "Expert":
        return "text-violet-700 dark:text-violet-300 bg-gradient-to-br from-violet-50 to-purple-100 dark:from-violet-900/30 dark:to-purple-900/20 border-violet-200 dark:border-violet-700/50";
      default:
        return "text-slate-700 dark:text-slate-300 bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-900/30 dark:to-gray-900/20 border-slate-200 dark:border-slate-700/50";
    }
  };

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {/* Daily Questions Progress */}
      <div className="group relative overflow-hidden rounded-lg border bg-card hover:shadow-lg transition-all duration-300 cursor-pointer">
        <div className="absolute top-0 right-0 w-20 h-20 bg-sky-500/10 rounded-bl-full" />
        <div className="relative p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2 rounded-lg bg-sky-500/10 group-hover:bg-sky-500/20 transition-colors">
              <CheckCircle className="w-5 h-5 text-sky-600 dark:text-sky-400" />
            </div>
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Progress
            </span>
          </div>
          <div>
            <p className="text-2xl font-bold text-sky-600 dark:text-sky-400 mb-1">
              {completionPercentage}%
            </p>
            <p className="text-xs text-muted-foreground">
              {completedQuestions} of {totalQuestions} complete
            </p>
          </div>
        </div>
      </div>

      {/* Remaining Questions */}
      <div className="group relative overflow-hidden rounded-lg border bg-card hover:shadow-lg transition-all duration-300 cursor-pointer">
        <div className="absolute top-0 right-0 w-20 h-20 bg-rose-500/10 rounded-bl-full" />
        <div className="relative p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2 rounded-lg bg-rose-500/10 group-hover:bg-rose-500/20 transition-colors">
              <Clock className="w-5 h-5 text-rose-600 dark:text-rose-400" />
            </div>
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Pending
            </span>
          </div>
          <div>
            <p className="text-2xl font-bold text-rose-600 dark:text-rose-400 mb-1">
              {remainingQuestions}
            </p>
            <p className="text-xs text-muted-foreground">questions remaining</p>
          </div>
        </div>
      </div>

      {/* Engineer Level */}
      <div className="group relative overflow-hidden rounded-lg border bg-card hover:shadow-lg transition-all duration-300 cursor-pointer">
        <div
          className={`absolute top-0 right-0 w-20 h-20 rounded-bl-full ${
            engineerLevel === "Beginner"
              ? "bg-emerald-500/10"
              : engineerLevel === "Intermediate"
              ? "bg-amber-500/10"
              : "bg-violet-500/10"
          }`}
        />
        <div className="relative p-4">
          <div className="flex items-center justify-between mb-3">
            <div
              className={`p-2 rounded-lg transition-colors ${
                engineerLevel === "Beginner"
                  ? "bg-emerald-500/10 group-hover:bg-emerald-500/20"
                  : engineerLevel === "Intermediate"
                  ? "bg-amber-500/10 group-hover:bg-amber-500/20"
                  : "bg-violet-500/10 group-hover:bg-violet-500/20"
              }`}
            >
              <Award
                className={`w-5 h-5 ${
                  engineerLevel === "Beginner"
                    ? "text-emerald-600 dark:text-emerald-400"
                    : engineerLevel === "Intermediate"
                    ? "text-amber-600 dark:text-amber-400"
                    : "text-violet-600 dark:text-violet-400"
                }`}
              />
            </div>
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Level
            </span>
          </div>
          <div>
            <p
              className={`text-2xl font-bold mb-1 ${
                engineerLevel === "Beginner"
                  ? "text-emerald-600 dark:text-emerald-400"
                  : engineerLevel === "Intermediate"
                  ? "text-amber-600 dark:text-amber-400"
                  : "text-violet-600 dark:text-violet-400"
              }`}
            >
              {engineerLevel}
            </p>
            <p className="text-xs text-muted-foreground">current skill tier</p>
          </div>
        </div>
      </div>

      {/* Global Rank */}
      <div className="group relative overflow-hidden rounded-lg border bg-card hover:shadow-lg transition-all duration-300 cursor-pointer">
        <div className="absolute top-0 right-0 w-20 h-20 bg-yellow-500/10 rounded-bl-full" />
        <div className="relative p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2 rounded-lg bg-yellow-500/10 group-hover:bg-yellow-500/20 transition-colors">
              <Trophy className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
            </div>
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Rank
            </span>
          </div>
          <div>
            <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400 mb-1">
              #{globalRank.toLocaleString()}
            </p>
            <p className="text-xs text-muted-foreground">global leaderboard</p>
          </div>
        </div>
      </div>
    </div>
  );
}
