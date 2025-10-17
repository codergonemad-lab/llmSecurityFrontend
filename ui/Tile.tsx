import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronRight } from "lucide-react";

interface TileProps {
  id: string;
  title: string;
  description: string;
  icon?: string;
  riskLevel?: string;
}

export default function Tile({
  id,
  title,
  description,
  icon,
  riskLevel,
}: TileProps) {
  const getRiskLevelColor = (level?: string) => {
    switch (level) {
      case "Critical":
        return "destructive";
      case "High":
        return "default";
      case "Medium":
        return "secondary";
      default:
        return "outline";
    }
  };

  return (
    <Link href={`/tile/${id}`} className="group block">
      <Card className="h-full transition-all duration-200 hover:shadow-lg hover:scale-[1.02] group-hover:border-primary">
        <CardHeader className="pb-4">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-primary to-primary/80 rounded-lg shadow-sm">
                <span className="text-primary-foreground text-xl">
                  {icon || title.charAt(0)}
                </span>
              </div>
              {riskLevel && (
                <Badge
                  variant={getRiskLevelColor(riskLevel)}
                  className="text-xs"
                >
                  {riskLevel}
                </Badge>
              )}
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
          </div>
          <CardTitle className="text-lg font-semibold group-hover:text-primary transition-colors line-clamp-2">
            {title}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription className="text-sm leading-relaxed line-clamp-3">
            {description}
          </CardDescription>
        </CardContent>
      </Card>
    </Link>
  );
}
