"use client";

import { useState } from "react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Brain, ArrowRight, RefreshCw } from "lucide-react";

const challengeQuestions = [
  {
    id: 1,
    question:
      "How would you prevent a prompt injection attack where a user tries to manipulate the LLM to ignore its system instructions?",
    category: "Prompt Injection",
    difficulty: "Medium",
  },
  {
    id: 2,
    question:
      "What measures should be implemented to prevent an LLM from exposing sensitive training data or API keys?",
    category: "Information Disclosure",
    difficulty: "High",
  },
  {
    id: 3,
    question:
      "How can you validate and sanitize LLM outputs before they are processed by downstream systems?",
    category: "Output Handling",
    difficulty: "Medium",
  },
  {
    id: 4,
    question:
      "What strategies would you use to detect and prevent data poisoning in your LLM training pipeline?",
    category: "Data Poisoning",
    difficulty: "High",
  },
  {
    id: 5,
    question:
      "How would you implement rate limiting and resource monitoring to prevent unbounded consumption attacks?",
    category: "Resource Management",
    difficulty: "Easy",
  },
  {
    id: 6,
    question:
      "What techniques can prevent system prompt leakage while maintaining LLM functionality?",
    category: "System Security",
    difficulty: "Medium",
  },
];

export default function ChallengeBanner() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const currentQuestion = challengeQuestions[currentQuestionIndex];

  const nextQuestion = () => {
    setCurrentQuestionIndex((prev) => (prev + 1) % challengeQuestions.length);
    setShowAnswer(false);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/20";
      case "Medium":
        return "text-yellow-600 dark:text-yellow-400 bg-yellow-100 dark:bg-yellow-900/20";
      case "High":
        return "text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/20";
      default:
        return "text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-900/20";
    }
  };

  return (
    <div className="mb-8">
      <Alert className="border-primary/20 bg-primary/5">
        <Brain className="h-5 w-5 text-primary" />
        <AlertDescription>
          <div className="flex items-start justify-between">
            <div className="flex-1 pr-4">
              <div className="flex items-center gap-2 mb-3">
                <h3 className="font-semibold text-lg">Security Challenge</h3>
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(
                    currentQuestion.difficulty
                  )}`}
                >
                  {currentQuestion.difficulty}
                </span>
                <span className="px-2 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
                  {currentQuestion.category}
                </span>
              </div>
              <p className="text-base mb-4 leading-relaxed">
                {currentQuestion.question}
              </p>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowAnswer(!showAnswer)}
                >
                  {showAnswer ? "Hide Hint" : "Show Hint"}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={nextQuestion}
                  className="flex items-center gap-1"
                >
                  <RefreshCw className="w-3 h-3" />
                  Next Challenge
                </Button>
                <Button size="sm" className="flex items-center gap-1">
                  Take Challenge
                  <ArrowRight className="w-3 h-3" />
                </Button>
              </div>
              {showAnswer && (
                <div className="mt-4 p-3 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    <strong>Hint:</strong> Consider implementing input
                    validation, output sanitization, rate limiting, and
                    monitoring. Review the related OWASP LLM risk below for
                    detailed guidance.
                  </p>
                </div>
              )}
            </div>
          </div>
        </AlertDescription>
      </Alert>
    </div>
  );
}
