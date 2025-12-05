import { useState, useMemo } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PoetryInput } from "@/components/PoetryInput";
import { MeterPatternPanel } from "@/components/MeterPatternPanel";
import { RadifPanel } from "@/components/RadifPanel";
import { QafiyaPanel } from "@/components/QafiyaPanel";
import { RhymeSuggestionPanel } from "@/components/RhymeSuggestionPanel";
import { analyzePoetry } from "@/lib/urduAnalyzer";

export default function Home() {
  const [poetryText, setPoetryText] = useState("");
  const [stanzaSize, setStanzaSize] = useState(2);

  const analysis = useMemo(() => {
    return analyzePoetry(poetryText);
  }, [poetryText]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-6">
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <PoetryInput
              value={poetryText}
              onChange={setPoetryText}
              stanzaSize={stanzaSize}
              onStanzaSizeChange={setStanzaSize}
            />
          </div>
          
          <div className="space-y-4">
            <MeterPatternPanel
              patterns={analysis.patterns}
              bahrName={analysis.bahrName}
              bahrPattern={analysis.bahrPattern}
            />
            
            <RadifPanel
              radif={analysis.radif}
              occurrences={analysis.radifOccurrences}
              lines={analysis.radifLines}
            />
            
            <QafiyaPanel
              words={analysis.qafiyaWords}
            />
            
            <RhymeSuggestionPanel
              suggestions={analysis.rhymeSuggestions}
            />
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
