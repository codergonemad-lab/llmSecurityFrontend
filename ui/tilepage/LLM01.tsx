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
  Target,
  Shield,
} from "lucide-react";

export default function LLM01() {
  const data = {
    title: "LLM01: Prompt Injection",
    content:
      "A Prompt Injection Vulnerability occurs when user prompts alter the LLM's intended behavior, potentially compromising system security.",
    icon: "🎯",
    riskLevel: "Critical",
    stats: [
      { label: "Risk Level", value: "Critical" },
      { label: "CVSS Score", value: "9.1" },
      { label: "Frequency", value: "High" },
      { label: "Impact", value: "Severe" },
    ],
    details: {
      description:
        "Prompt injection attacks manipulate LLM through crafted inputs, causing the model to execute unintended actions. This can lead to unauthorized access, data exfiltration, or system compromise.",
      examples: [
        "Direct prompt injection through user inputs",
        "Indirect injection via external content",
        "Jailbreaking attempts to bypass safety measures",
        "Social engineering through conversation manipulation",
      ],
      mitigations: [
        "Implement input validation and sanitization",
        "Use privilege control and access restrictions",
        "Apply prompt engineering best practices",
        "Monitor and log all LLM interactions",
        "Implement output filtering and validation",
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
              <div className="flex items-center justify-center w-20 h-20 bg-gradient-to-br from-destructive to-destructive/80 rounded-xl shadow-lg">
                <Target className="w-10 h-10 text-destructive-foreground" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-4xl font-bold tracking-tight">
                    {data.title}
                  </h1>
                  <Badge variant="destructive" className="text-sm">
                    {data.riskLevel} Risk
                  </Badge>
                </div>
                <p className="text-xl text-muted-foreground">{data.content}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {data.stats.map((stat, index) => (
              <Card key={index} className="border-destructive/20">
                <CardHeader className="pb-2">
                  <CardDescription className="text-xs font-medium">
                    {stat.label}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-destructive">
                    {stat.value}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Alert className="mb-8 border-destructive/20 bg-destructive/5">
            <Shield className="h-4 w-4 text-destructive" />
            <AlertDescription className="text-destructive">
              <strong>Critical Security Risk:</strong> Prompt injection is the
              most severe LLM vulnerability, capable of completely compromising
              system security and user data.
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
                      <div className="flex items-center justify-center w-6 h-6 bg-destructive/10 rounded-full mt-0.5">
                        <span className="text-destructive text-xs font-medium">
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
