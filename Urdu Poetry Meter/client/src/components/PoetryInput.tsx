import { useState, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Edit3 } from "lucide-react";

interface PoetryInputProps {
  value: string;
  onChange: (value: string) => void;
  stanzaSize: number;
  onStanzaSizeChange: (size: number) => void;
}

export function PoetryInput({ value, onChange, stanzaSize, onStanzaSizeChange }: PoetryInputProps) {
  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === " " && e.target instanceof HTMLTextAreaElement) {
      const textarea = e.target;
      const cursorPos = textarea.selectionStart;
      const textBefore = value.substring(0, cursorPos);
      const textAfter = value.substring(cursorPos);
      
      const lines = textBefore.split("\n");
      const currentLineIndex = lines.length - 1;
      
      if ((currentLineIndex + 1) % stanzaSize === 0 && lines[currentLineIndex].trim() !== "") {
        e.preventDefault();
        const newValue = textBefore + "\n\n" + textAfter;
        onChange(newValue);
        setTimeout(() => {
          textarea.selectionStart = textarea.selectionEnd = cursorPos + 2;
        }, 0);
      }
    }
  }, [value, onChange, stanzaSize]);

  const lineCount = value.split("\n").filter(line => line.trim()).length;

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-4">
        <div className="flex items-center gap-2">
          <Edit3 className="h-5 w-5 text-muted-foreground" />
          <CardTitle className="text-lg">Poetry Input</CardTitle>
        </div>
        <div className="flex items-center gap-2">
          <Label htmlFor="stanza-size" className="text-sm text-muted-foreground whitespace-nowrap">
            Stanza Lines:
          </Label>
          <Select
            value={stanzaSize.toString()}
            onValueChange={(v) => onStanzaSizeChange(parseInt(v))}
          >
            <SelectTrigger id="stanza-size" className="w-16" data-testid="select-stanza-size">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2">2</SelectItem>
              <SelectItem value="3">3</SelectItem>
              <SelectItem value="4">4</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col gap-2">
        <Textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="شعر یہاں لکھیں... (Type your poetry here...)"
          className="flex-1 min-h-[300px] font-urdu text-xl leading-loose resize-none text-right"
          dir="rtl"
          data-testid="input-poetry"
        />
        <p className="text-xs text-muted-foreground text-right">
          {lineCount} {lineCount === 1 ? "line" : "lines"} | Press space at end of line {stanzaSize} to create stanza break
        </p>
      </CardContent>
    </Card>
  );
}
