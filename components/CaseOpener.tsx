"use client";

import { useState } from "react";
import { Case, Skin } from "@/lib/types";
import { openCase } from "@/lib/cases";

export default function CaseOpener({ caseData }: { caseData: Case }) {
  const [result, setResult] = useState<Skin | null>(null);
  const [spinning, setSpinning] = useState(false);
  const [spinItems, setSpinItems] = useState<Skin[]>([]);

  const handleOpen = () => {
    if (spinning) return;
    setSpinning(true);
    setResult(null);

    const strip: Skin[] = [];
    for (let i = 0; i < 40; i++) {
      const idx = Math.floor(Math.random() * caseData.items.length);
      strip.push(caseData.items[idx].skin);
    }
    const winner = openCase(caseData);
    strip[30] = winner;
    setSpinItems(strip);

    setTimeout(() => {
      setResult(winner);
      setSpinning(false);
      try {
        const saved = JSON.parse(localStorage.getItem("cs-inventory") || "[]");
        saved.unshift(winner);
        localStorage.setItem("cs-inventory", JSON.stringify(saved.slice(0, 50)));
      } catch (e) {
        console.error(e);
      }
    }, 3000);
  };

  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-6 text-center">
      <div className="relative h-40 overflow-hidden bg-black/70 rounded-lg mb-6">
        {spinning && spinItems.length > 0 ? (
          <div className="flex h-full animate-pulse">
            {spinItems.slice(0, 8).map((skin, i) => (
              <div key={i} className="w-32 flex-shrink-0 flex flex-col items-center justify-center">
                <img src={skin.image} alt="" className="w-20 h-20 object-contain" />
                <span className="text-xs truncate px-1" style={{ color: skin.color }}>
                  {skin.name.split("|").pop()?.trim()}
                </span>
              </div>
            ))}
          </div>
        ) : result ? (
          <div className="h-full flex flex-col items-center justify-center">
            <img src={result.image} alt={result.name} className="w-24 h-24 object-contain mb-2" />
            <div className="font-bold" style={{ color: result.color }}>{result.name}</div>
            <div className="text-cs-accent">${result.price.toFixed(2)}</div>
          </div>
        ) : (
          <div className="h-full flex items-center justify-center text-5xl">📦</div>
        )}
        <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-cs-accent -translate-x-1/2" />
      </div>

      <button
        onClick={handleOpen}
        disabled={spinning}
        className="px-6 py-3 bg-cs-accent text-black font-bold rounded-lg disabled:opacity-50"
      >
        {spinning ? "Opening..." : `Open Case ($${caseData.price.toFixed(2)})`}
      </button>
    </div>
  );
}
