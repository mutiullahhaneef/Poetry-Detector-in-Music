import { useState } from "react";
import { PoetryInput } from "../PoetryInput";

export default function PoetryInputExample() {
  const [value, setValue] = useState("");
  const [stanzaSize, setStanzaSize] = useState(2);
  
  return (
    <div className="h-[400px]">
      <PoetryInput
        value={value}
        onChange={setValue}
        stanzaSize={stanzaSize}
        onStanzaSizeChange={setStanzaSize}
      />
    </div>
  );
}
