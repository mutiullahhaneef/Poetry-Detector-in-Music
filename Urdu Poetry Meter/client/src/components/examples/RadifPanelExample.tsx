import { RadifPanel } from "../RadifPanel";

export default function RadifPanelExample() {
  // todo: remove mock functionality
  return (
    <RadifPanel
      radif="آیا"
      occurrences={4}
      lines={[
        "جب ذرا غور کیا آئینہ نظر آیا",
        "اور پھر دل میں خیال ترا آیا",
        "تیری یاد میں کچھ ایسا سماں آیا",
        "پھر سے وہ دور جوانی کا نظارہ آیا",
      ]}
    />
  );
}
