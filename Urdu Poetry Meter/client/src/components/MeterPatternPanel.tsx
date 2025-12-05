import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Music } from "lucide-react";

interface MeterPattern {
  line: string;
  pattern: string[];
}

interface MeterPatternPanelProps {
  patterns: MeterPattern[];
  bahrName: string | null;
  bahrPattern: string | null;
}

export function MeterPatternPanel({ patterns, bahrName, bahrPattern }: MeterPatternPanelProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <Music className="h-5 w-5 text-muted-foreground" />
            <CardTitle className="text-lg">Pattern / Wazn</CardTitle>
          </div>
          {bahrName && (
            <Badge variant="secondary" className="text-sm" data-testid="badge-bahr-name">
              {bahrName}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {patterns.length === 0 ? (
          <p className="text-muted-foreground text-sm text-center py-4">
            Enter poetry to see patterns
          </p>
        ) : (
          <div className="space-y-4">
            {patterns.map((item, index) => (
              <div key={index} className="space-y-2">
                <p className="font-urdu text-right text-lg leading-relaxed truncate" dir="rtl" data-testid={`text-line-${index}`}>
                  {item.line}
                </p>
                <div className="flex flex-wrap gap-1 justify-end" dir="rtl">
                  {item.pattern.map((symbol, i) => (
                    <span
                      key={i}
                      className={`inline-flex items-center justify-center w-8 h-8 rounded-md text-sm font-mono ${
                        symbol === "-"
                          ? "bg-primary/20 text-foreground"
                          : "bg-muted text-muted-foreground"
                      }`}
                      data-testid={`pattern-symbol-${index}-${i}`}
                    >
                      {symbol}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
