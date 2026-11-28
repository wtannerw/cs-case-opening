"use client";

import { useState } from "react";
import { Case, Skin } from "@/lib/types";
import { openCase } from "@/lib/cases";

export default function CaseOpener({ caseData }: { caseData: Case }) {
  const [result, setResult] = useState<Skin | null>(null);
  const [spinning, setSpinning] = useState(false);
  const [spinItems, setSpinItems] = useState<Skin[]>([]);
  const [spinKey, setSpinKey] = useState(0);
  const [translateX, setTranslateX] = useState(0);

  const ITEM_WIDTH = 144; // w-36 = 9rem = 144px
  const WINNER_INDEX = 40;

  const handleOpen = () => {
    if (spinning) return;
    setSpinning(true);
    setResult(null);
    setSpinKey((k) => k + 1);

    const strip: Skin[] = [];
    for (let i = 0; i < 55; i++) {
      const randomItem = caseData.items[Math.floor(Math.random() * caseData.items.length)].skin;
      strip.push(randomItem);
    }
    const winner = openCase(caseData);
    strip[WINNER_INDEX] = winner;
    setSpinItems(strip);

    // Calculate exact translate so the center of the winner item lands on the center line
    const centerOffset = ITEM_WIDTH / 2;
    const targetTranslate = -(WINNER_INDEX * ITEM_WIDTH) + centerOffset;
    setTranslateX(targetTranslate);

    setTimeout(() => {
      setResult(winner);
      setSpinning(false);
      try {
        const saved = JSON.parse(localStorage.getItem("cs-inventory") || "[]");
        saved.unshift(winner);
        localStorage.setItem("cs-inventory", JSON.stringify(saved.slice(0, 50)));
      } catch {}
    }, 4500);
  };

  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-6 md:p-8 text-center">
      <div className="relative h-48 overflow-hidden bg-black/80 rounded-lg mb-6 border border-white/10">
        {spinning ? (
          <div
            key={spinKey}
            className="flex absolute top-0 h-full"
            style={{
              left: "50%",
              transform: `translateX(${translateX}px)`,
              transition: "transform 4.5s cubic-bezier(0.12, 0.6, 0.1, 1)",
            }}
          >
            {spinItems.map((skin, i) => (
              <div
                key={i}
                className="w-36 h-full flex-shrink-0 flex flex-col items-center justify-center px-1 border-r border-white/10"
              >
                <img
                  src={skin.image}
                  alt={skin.name}
                  className="w-28 h-28 object-contain mb-1"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.opacity = "0.3";
                  }}
                />
                <div className="text-[10px] font-medium truncate w-full text-center px-1" style={{ color: skin.color }}>
                  {skin.name.split("|")[1]?.trim() || skin.name}
                </div>
                <div className="text-cs-accent text-[10px]">${skin.price}</div>
              </div>
            ))}
          </div>
        ) : result ? (
          <div className="h-full flex flex-col items-center justify-center">
            <img src={result.image} alt={result.name} className="w-32 h-32 object-contain mb-2" />
            <div className="text-lg font-bold" style={{ color: result.color }}>{result.name}</div>
            <div className="text-cs-accent text-xl">${result.price.toFixed(2)}</div>
          </div>
        ) : (
          <div className="h-full flex items-center justify-center text-6xl opacity-60">📦</div>
        )}
        {/* Center indicator */}
        <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-cs-accent -translate-x-1/2 z-10 shadow-[0_0_10px_#00ff9d]" />
      </div>

      <button
        onClick={handleOpen}
        disabled={spinning}
        className="px-8 py-4 bg-cs-accent text-cs-darker font-bold rounded-lg hover:bg-white transition disabled:opacity-50 text-lg"
      >
        {spinning ? "Opening..." : `Open Case ($${caseData.price.toFixed(2)})`}
      </button>
    </div>
  );
}
