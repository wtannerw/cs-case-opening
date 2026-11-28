"use client";

import { useState } from "react";
import { Case, Skin } from "@/lib/types";
import { openCase } from "@/lib/cases";

export default function CaseOpener({ caseData }: { caseData: Case }) {
  const [result, setResult] = useState<Skin | null>(null);
  const [spinning, setSpinning] = useState(false);
  const [spinItems, setSpinItems] = useState<Skin[]>([]);
  const [spinKey, setSpinKey] = useState(0);

  const handleOpen = () => {
    if (spinning) return;
    setSpinning(true);
    setResult(null);
    setSpinKey((k) => k + 1);

    // Build a long strip for a smooth roulette
    const strip: Skin[] = [];
    for (let i = 0; i < 60; i++) {
      const randomItem = caseData.items[Math.floor(Math.random() * caseData.items.length)].skin;
      strip.push(randomItem);
    }
    const winner = openCase(caseData);
    // Place winner near the end so the animation lands on it
    strip[50] = winner;
    setSpinItems(strip);

    setTimeout(() => {
      setResult(winner);
      setSpinning(false);
      // Save to inventory
      try {
        const saved = JSON.parse(localStorage.getItem("cs-inventory") || "[]");
        saved.unshift(winner);
        localStorage.setItem("cs-inventory", JSON.stringify(saved.slice(0, 50)));
      } catch {}
    }, 4500);
  };

  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-6 md:p-8 text-center">
      <div className="relative h-36 md:h-40 overflow-hidden bg-black/70 rounded-lg mb-6 border border-white/10">
        {spinning ? (
          <div
            key={spinKey}
            className="flex absolute top-0 h-full animate-roulette"
            style={{ left: "50%" }}
          >
            {spinItems.map((skin, i) => (
              <div
                key={i}
                className="w-28 md:w-32 h-full flex-shrink-0 flex flex-col items-center justify-center px-2 border-r border-white/5"
              >
                <div
                  className="text-xs md:text-sm font-medium truncate w-full text-center"
                  style={{ color: skin.color }}
                >
                  {skin.name.split("|")[1]?.trim() || skin.name}
                </div>
                <div className="text-cs-accent text-xs md:text-sm mt-1">${skin.price}</div>
              </div>
            ))}
          </div>
        ) : result ? (
          <div className="h-full flex flex-col items-center justify-center animate-fade-in">
            <div className="text-5xl mb-1">✨</div>
            <div className="text-lg md:text-xl font-bold" style={{ color: result.color }}>
              {result.name}
            </div>
            <div className="text-cs-accent text-base md:text-lg">${result.price.toFixed(2)}</div>
          </div>
        ) : (
          <div className="h-full flex items-center justify-center text-6xl opacity-70">📦</div>
        )}
        {/* Center indicator line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-cs-accent -translate-x-1/2 z-10 shadow-[0_0_8px_#00ff9d]" />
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
