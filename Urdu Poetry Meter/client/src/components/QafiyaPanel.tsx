import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "lucide-react";

interface QafiyaPanelProps {
  words: string[];
}

export function QafiyaPanel({ words }: QafiyaPanelProps) {
  const hasQafiya = words.length > 0;

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <Link className="h-5 w-5 text-muted-foreground" />
          <CardTitle className="text-lg">Qafiya Detection</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        {!hasQafiya ? (
          <p className="text-muted-foreground text-sm text-center py-4" data-testid="text-qafiya-not-detected">
            Not detected
          </p>
        ) : (
          <div className="space-y-2">
            <p className="text-xs text-muted-foreground text-right">Qafiya words:</p>
            <div className="flex flex-wrap gap-2 justify-end" dir="rtl">
              {words.map((word, index) => (
                <Badge
                  key={index}
                  variant="outline"
                  className="font-urdu text-sm"
                  data-testid={`word-qafiya-${index}`}
                >
                  {word}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
