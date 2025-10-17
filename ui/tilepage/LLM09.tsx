"use client";

import Header from "../Header";
import Footer from "../Footer";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import {
  ArrowLeft,
  ExternalLink,
  CheckCircle,
  XCircle,
  Info,
  AlertTriangle,
  X,
} from "lucide-react";

export default function LLM09() {
  const data = {
    title: "LLM09: Misinformation",
    content:
      "Misinformation from LLMs poses a core vulnerability for applications relying on accurate information.",
    icon: "❌",
    riskLevel: "Medium",
    stats: [
      { label: "Risk Level", value: "Medium" },
      { label: "CVSS Score", value: "5.8" },
      { label: "Frequency", value: "High" },
      { label: "Impact", value: "Medium" },
    ],
    details: {
      description:
        "LLMs may generate false, misleading, or hallucinated information that can impact decision-making and system reliability.",
      examples: [
        "Factual inaccuracies in generated content",
        "Hallucinated information presented as fact",
        "Biased responses affecting decision-making",
        "Outdated information from training data",
        "Fabricated citations and references",
      ],
      mitigations: [
        "Implement fact-checking mechanisms and verification",
        "Use multiple information sources for validation",
        "Apply confidence scoring and uncertainty quantification",
        "Regular model updates and retraining with current data",
        "Human oversight for critical information",
        "Implement source attribution and transparency",
      ],
    },
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1">
        <div className="w-full py-8 px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <Button variant="ghost" asChild className="mb-6">
              <Link href="/" className="flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                Back to Dashboard
              </Link>
            </Button>

            <div className="flex items-start gap-6 mb-6">
              <div className="flex items-center justify-center w-20 h-20 bg-gradient-to-br from-red-500 to-red-600 rounded-xl shadow-lg">
                <X className="w-10 h-10 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-4xl font-bold tracking-tight">
                    {data.title}
                  </h1>
                  <Badge
                    variant="secondary"
                    className="text-sm bg-yellow-500 text-white hover:bg-yellow-600"
                  >
                    {data.riskLevel} Risk
                  </Badge>
                </div>
                <p className="text-xl text-muted-foreground">{data.content}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {data.stats.map((stat, index) => (
              <Card
                key={index}
                className="border-yellow-200 dark:border-yellow-800"
              >
                <CardHeader className="pb-2">
                  <CardDescription className="text-xs font-medium">
                    {stat.label}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
                    {stat.value}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Alert className="mb-8 border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-900/20">
            <AlertTriangle className="h-4 w-4 text-red-600 dark:text-red-400" />
            <AlertDescription className="text-red-700 dark:text-red-300">
              <strong>Misinformation Risk:</strong> False or misleading
              information can lead to poor decisions and eroded trust in AI
              systems.
            </AlertDescription>
          </Alert>

          <Separator className="mb-8" />

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Info className="w-5 h-5" />
                  Risk Description
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {data.details.description}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <XCircle className="w-5 h-5 text-destructive" />
                  Common Attack Examples
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {data.details.examples.map((example, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="flex items-center justify-center w-6 h-6 bg-red-100 dark:bg-red-900/30 rounded-full mt-0.5">
                        <span className="text-red-600 dark:text-red-400 text-xs font-medium">
                          {index + 1}
                        </span>
                      </div>
                      <span className="text-muted-foreground">{example}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  Prevention & Mitigation Strategies
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {data.details.mitigations.map((mitigation, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">
                        {mitigation}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Alert>
              <Info className="h-4 w-4" />
              <AlertDescription>
                <strong>OWASP Reference:</strong> This risk is part of the OWASP
                Top 10 for Large Language Model Applications (2025). For more
                detailed information, visit the{" "}
                <Button variant="link" className="p-0 h-auto" asChild>
                  <Link
                    href="https://genai.owasp.org/llm-top-10/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1"
                  >
                    official OWASP documentation
                    <ExternalLink className="w-3 h-3" />
                  </Link>
                </Button>
              </AlertDescription>
            </Alert>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
