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
  Eye,
  Lock,
} from "lucide-react";

export default function LLM02() {
  const data = {
    title: "LLM02: Sensitive Information Disclosure",
    content:
      "Risk of exposing sensitive information that can affect both the LLM and its application environment.",
    icon: "🔍",
    riskLevel: "High",
    stats: [
      { label: "Risk Level", value: "High" },
      { label: "CVSS Score", value: "8.2" },
      { label: "Frequency", value: "Medium" },
      { label: "Impact", value: "High" },
    ],
    details: {
      description:
        "LLMs may inadvertently reveal sensitive information from training data, system prompts, or user conversations, leading to privacy breaches and compliance violations.",
      examples: [
        "Training data leakage exposing personal information",
        "System prompt exposure revealing internal configurations",
        "Cross-user data bleeding between conversations",
        "API key or credential exposure in responses",
        "Corporate intellectual property disclosure",
      ],
      mitigations: [
        "Implement data loss prevention (DLP) controls",
        "Use differential privacy techniques",
        "Regular security audits and testing",
        "Implement proper data handling policies",
        "Apply data classification and labeling",
        "Use output filtering and redaction",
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
              <div className="flex items-center justify-center w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg">
                <Eye className="w-10 h-10 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-4xl font-bold tracking-tight">
                    {data.title}
                  </h1>
                  <Badge
                    variant="default"
                    className="text-sm bg-orange-500 hover:bg-orange-600"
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
                className="border-orange-200 dark:border-orange-800"
              >
                <CardHeader className="pb-2">
                  <CardDescription className="text-xs font-medium">
                    {stat.label}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                    {stat.value}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Alert className="mb-8 border-orange-200 bg-orange-50 dark:border-orange-800 dark:bg-orange-900/20">
            <Lock className="h-4 w-4 text-orange-600 dark:text-orange-400" />
            <AlertDescription className="text-orange-700 dark:text-orange-300">
              <strong>Privacy Risk:</strong> Information disclosure can lead to
              regulatory violations, privacy breaches, and loss of competitive
              advantage.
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
                      <div className="flex items-center justify-center w-6 h-6 bg-orange-100 dark:bg-orange-900/30 rounded-full mt-0.5">
                        <span className="text-orange-600 dark:text-orange-400 text-xs font-medium">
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
