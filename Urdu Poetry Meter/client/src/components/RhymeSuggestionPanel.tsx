import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sparkles, Copy, Check } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface RhymeSuggestionPanelProps {
  suggestions: string[];
}

export function RhymeSuggestionPanel({ suggestions }: RhymeSuggestionPanelProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const { toast } = useToast();

  const handleCopy = (word: string, index: number) => {
    navigator.clipboard.writeText(word);
    setCopiedIndex(index);
    toast({
      description: `"${word}" copied to clipboard`,
    });
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-muted-foreground" />
          <CardTitle className="text-lg">Rhyme Suggestions</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        {suggestions.length === 0 ? (
          <p className="text-muted-foreground text-sm text-center py-4">
            Enter poetry to get rhyme suggestions
          </p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {suggestions.map((word, index) => (
              <Button
                key={index}
                variant="outline"
                className="font-urdu text-base justify-between gap-2 h-auto py-2"
                onClick={() => handleCopy(word, index)}
                data-testid={`button-suggestion-${index}`}
              >
                <span className="truncate">{word}</span>
                {copiedIndex === index ? (
                  <Check className="h-4 w-4 flex-shrink-0 text-green-500" />
                ) : (
                  <Copy className="h-4 w-4 flex-shrink-0 text-muted-foreground" />
                )}
              </Button>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
