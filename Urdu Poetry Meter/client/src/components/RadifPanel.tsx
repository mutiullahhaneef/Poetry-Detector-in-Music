import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Repeat } from "lucide-react";

interface RadifPanelProps {
  radif: string | null;
  occurrences: number;
  lines: string[];
}

export function RadifPanel({ radif, occurrences, lines }: RadifPanelProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <Repeat className="h-5 w-5 text-muted-foreground" />
            <CardTitle className="text-lg">Radif Detection</CardTitle>
          </div>
          {radif && (
            <Badge variant="outline" data-testid="badge-radif-count">
              {occurrences} occurrences
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {!radif ? (
          <p className="text-muted-foreground text-sm text-center py-4" data-testid="text-radif-not-detected">
            Not detected
          </p>
        ) : (
          <div className="space-y-3">
            <div className="flex items-center justify-end gap-2" dir="rtl">
              <span className="text-sm text-muted-foreground">Radif:</span>
              <Badge className="font-urdu text-base px-3 py-1" data-testid="text-radif">
                {radif}
              </Badge>
            </div>
            <div className="border-t pt-3">
              <p className="text-xs text-muted-foreground mb-2 text-right">Found in lines:</p>
              <div className="space-y-1">
                {lines.map((line, index) => (
                  <p
                    key={index}
                    className="font-urdu text-right text-sm bg-muted/50 rounded px-2 py-1 truncate"
                    dir="rtl"
                    data-testid={`text-radif-line-${index}`}
                  >
                    {line}
                  </p>
                ))}
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
