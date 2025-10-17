import Tile from "../Tile";

const practiceRisks = [
  {
    id: "1",
    title: "LLM01: Prompt Injection",
    description:
      "A vulnerability where user prompts alter the LLM's intended behavior, potentially compromising system security.",
    icon: "🎯",
    riskLevel: "Critical",
  },
  {
    id: "2",
    title: "LLM02: Sensitive Information Disclosure",
    description:
      "Risk of exposing sensitive information that can affect both the LLM and its application environment.",
    icon: "🔍",
    riskLevel: "High",
  },
  {
    id: "3",
    title: "LLM03: Supply Chain",
    description:
      "LLM supply chains are susceptible to various vulnerabilities that can compromise the entire system.",
    icon: "⛓️",
    riskLevel: "High",
  },
  {
    id: "4",
    title: "LLM04: Data and Model Poisoning",
    description:
      "Data poisoning occurs when pre-training, fine-tuning, or embedding data is manipulated maliciously.",
    icon: "☠️",
    riskLevel: "High",
  },
  {
    id: "5",
    title: "LLM05: Improper Output Handling",
    description:
      "Insufficient validation, sanitization, and handling of LLM outputs before downstream processing.",
    icon: "⚠️",
    riskLevel: "Medium",
  },
  {
    id: "6",
    title: "LLM06: Excessive Agency",
    description:
      "LLM-based systems granted excessive degree of agency that can lead to unintended consequences.",
    icon: "🤖",
    riskLevel: "Medium",
  },
  {
    id: "7",
    title: "LLM07: System Prompt Leakage",
    description:
      "Vulnerability where system prompts are exposed, revealing sensitive configuration and instructions.",
    icon: "📜",
    riskLevel: "Medium",
  },
  {
    id: "8",
    title: "LLM08: Vector and Embedding Weaknesses",
    description:
      "Vulnerabilities in vector and embedding systems present significant security risks in AI applications.",
    icon: "🔢",
    riskLevel: "Medium",
  },
  {
    id: "9",
    title: "LLM09: Misinformation",
    description:
      "Misinformation from LLMs poses a core vulnerability for applications relying on accurate information.",
    icon: "❌",
    riskLevel: "Medium",
  },
  {
    id: "10",
    title: "LLM10: Unbounded Consumption",
    description:
      "Process where Large Language Models consume excessive resources, leading to service degradation.",
    icon: "🔥",
    riskLevel: "Medium",
  },
];

interface PracticeCardsProps {
  title?: string;
  description?: string;
}

export default function PracticeCards({
  title = "OWASP LLM Security Risks - Practice Section",
  description = "Learn and practice with the top 10 security risks for Large Language Models",
}: PracticeCardsProps) {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight mb-4">{title}</h2>
        <p className="text-lg text-muted-foreground mb-8 max-w-3xl mx-auto">
          {description}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {practiceRisks.map((risk) => (
          <Tile
            key={risk.id}
            id={risk.id}
            title={risk.title}
            description={risk.description}
            icon={risk.icon}
            riskLevel={risk.riskLevel}
          />
        ))}
      </div>
    </div>
  );
}
