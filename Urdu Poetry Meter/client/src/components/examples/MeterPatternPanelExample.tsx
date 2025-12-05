import { MeterPatternPanel } from "../MeterPatternPanel";

export default function MeterPatternPanelExample() {
  // todo: remove mock functionality
  const mockPatterns = [
    {
      line: "دل کے آئینے میں ہے تصویرِ یار",
      pattern: ["-", "◡", "-", "-", "◡", "-", "-", "◡", "-"],
    },
    {
      line: "جب ذرا غور کیا آئینہ نظر آیا",
      pattern: ["-", "◡", "-", "-", "◡", "-", "-", "◡", "-", "◡"],
    },
  ];

  return (
    <MeterPatternPanel
      patterns={mockPatterns}
      bahrName="Bahr-e-Hazaj"
      bahrPattern="مفاعیلن مفاعیلن مفاعیلن"
    />
  );
}
