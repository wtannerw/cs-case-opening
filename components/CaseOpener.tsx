"use client";

import { useState, useRef, useEffect } from "react";
import { Case, Skin } from "@/lib/types";
import { openCase } from "@/lib/cases";

const ITEM_WIDTH = 150; // px
const TOTAL_ITEMS = 70;
const WINNER_INDEX = 50; // far enough for a long spin

export default function CaseOpener({ caseData }: { caseData: Case }) {
  const [result, setResult] = useState<Skin | null>(null);
  const [spinning, setSpinning] = useState(false);
  const [items, setItems] = useState<Skin[]>([]);
  const stripRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleOpen = () => {
    if (spinning) return;

    const winner = openCase(caseData);

    const strip: Skin[] = Array.from({ length: TOTAL_ITEMS }, () =>
      caseData.items[Math.floor(Math.random() * caseData.items.length)].skin
    );
    strip[WINNER_INDEX] = winner;

    setItems(strip);
    setResult(null);
    setSpinning(true);

    // Wait for DOM
    setTimeout(() => {
      const stripEl = stripRef.current;
      const containerEl = containerRef.current;
      if (!stripEl || !containerEl) return;

      const containerWidth = containerEl.clientWidth;
      // Center of winner item should align with center of container
      const targetTranslate = -(WINNER_INDEX * ITEM_WIDTH) + (containerWidth / 2 - ITEM_WIDTH / 2);

      // Reset
      stripEl.style.transition = "none";
      stripEl.style.transform = "translateX(0px)";

      // Force reflow
      stripEl.offsetHeight;

      // Animate
      stripEl.style.transition = "transform 5.2s cubic-bezier(0.08, 0.7, 0.05, 1)";
      stripEl.style.transform = `translateX(${targetTranslate}px)`;
    }, 50);

    setTimeout(() => {
      setResult(winner);
      setSpinning(false);
      try {
        const inv = JSON.parse(localStorage.getItem("cs-inventory") || "[]");
        inv.unshift(winner);
        localStorage.setItem("cs-inventory", JSON.stringify(inv.slice(0, 50)));
      } catch {}
    }, 5400);
  };

  return (
    <div className="bg-[#0c0c14] border border-white/10 rounded-2xl p-6">
      <div
        ref={containerRef}
        className="relative h-52 overflow-hidden rounded-xl bg-black/80 mb-6"
      >
        {/* Center indicator */}
        <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-[#00ff9d] -translate-x-1/2 z-30 shadow-[0_0_16px_#00ff9d]" />

        <div
          ref={stripRef}
          className="flex absolute top-0 h-full"
          style={{ willChange: "transform" }}
        >
          {items.map((skin, idx) => (
            <div
              key={idx}
              className="flex-shrink-0 flex flex-col items-center justify-center px-2"
              style={{ width: ITEM_WIDTH }}
            >
              <img
                src={skin.image}
                alt={skin.name}
                className="w-32 h-32 object-contain drop-shadow-lg"
                draggable={false}
              />
              <div
                className="text-xs font-semibold truncate w-full text-center mt-1"
                style={{ color: skin.color }}
              >
                {skin.name.split("|").pop()?.trim() || skin.name}
              </div>
            </div>
          ))}
        </div>

        {!spinning && result && (
          <div className="absolute inset-0 bg-black/85 flex flex-col items-center justify-center z-40">
            <img src={result.image} alt={result.name} className="w-36 h-36 object-contain mb-3" />
            <div className="text-2xl font-bold" style={{ color: result.color }}>
              {result.name}
            </div>
            <div className="text-[#00ff9d] text-3xl font-bold mt-1">
              ${result.price.toFixed(2)}
            </div>
          </div>
        )}

        {!spinning && !result && (
          <div className="absolute inset-0 flex items-center justify-center text-7xl opacity-20">
            📦
          </div>
        )}
      </div>

      <button
        onClick={handleOpen}
        disabled={spinning}
        className="w-full max-w-sm mx-auto block py-4 bg-[#00ff9d] text-black font-bold text-lg rounded-xl hover:brightness-110 disabled:opacity-50 transition"
      >
        {spinning ? "Spinning..." : `Open Case · $${caseData.price.toFixed(2)}`}
      </button>
    </div>
  );
}
