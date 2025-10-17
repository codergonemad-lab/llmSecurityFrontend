"use client";

import LLM01 from "./tilepage/LLM01";
import LLM02 from "./tilepage/LLM02";
import LLM03 from "./tilepage/LLM03";
import LLM04 from "./tilepage/LLM04";
import LLM05 from "./tilepage/LLM05";
import LLM06 from "./tilepage/LLM06";
import LLM07 from "./tilepage/LLM07";
import LLM08 from "./tilepage/LLM08";
import LLM09 from "./tilepage/LLM09";
import LLM10 from "./tilepage/LLM10";

interface TilePageProps {
  id: string;
}

export default function TilePage({ id }: TilePageProps) {
  // Map tile IDs to their respective components
  const tileComponents = {
    "1": LLM01,
    "2": LLM02,
    "3": LLM03,
    "4": LLM04,
    "5": LLM05,
    "6": LLM06,
    "7": LLM07,
    "8": LLM08,
    "9": LLM09,
    "10": LLM10,
  };

  const TileComponent = tileComponents[id as keyof typeof tileComponents];

  if (!TileComponent) {
    // Fallback for unknown tile IDs
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center">
        <h1 className="text-4xl font-bold mb-4">Risk Not Found</h1>
        <p className="text-xl text-muted-foreground mb-6">
          The requested OWASP LLM risk could not be found.
        </p>
        <a href="/" className="text-primary hover:underline">
          Return to Dashboard
        </a>
      </div>
    );
  }

  return <TileComponent />;
}
