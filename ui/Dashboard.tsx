import Header from "./Header";
import Footer from "./Footer";
import UserProgressCards from "./Dashboard/UserProgressCards";
import ChallengeBanner from "./Dashboard/ChallengeBanner";
import PracticeCards from "./Dashboard/PracticeCards";
import { Separator } from "@/components/ui/separator";

export default function Dashboard() {
  // Mock data for daily questions progress - in real app, this would come from an API or state management
  const userProgress = {
    completedQuestions: 45,
    remainingQuestions: 15,
    engineerLevel: "Intermediate" as const,
    globalRank: 1247,
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1">
        <div className="w-full py-12 px-4 sm:px-6 lg:px-8">
          {/* Daily Progress Cards Section */}
          <UserProgressCards
            completedQuestions={userProgress.completedQuestions}
            remainingQuestions={userProgress.remainingQuestions}
            engineerLevel={userProgress.engineerLevel}
            globalRank={userProgress.globalRank}
          />

          <Separator className="mb-8" />

          {/* Challenge Banner Section */}
          <ChallengeBanner />

          <Separator className="mb-8" />

          {/* Practice Cards Section */}
          <PracticeCards />
        </div>
      </main>

      <Footer />
    </div>
  );
}
