"use client";

import { useState, useRef, useEffect } from "react";
import { Case, Skin } from "@/lib/types";
import { openCase } from "@/lib/cases";

export default function CaseOpener({ caseData }: { caseData: Case }) {
  const [result, setResult] = useState<Skin | null>(null);
  const [spinning, setSpinning] = useState(false);
  const [items, setItems] = useState<Skin[]>([]);
  const stripRef = useRef<HTMLDivElement>(null);

  const ITEM_WIDTH = 140;

  const handleOpen = () => {
    if (spinning) return;
    setSpinning(true);
    setResult(null);

    // Build long strip
    const strip: Skin[] = [];
    for (let i = 0; i < 60; i++) {
      strip.push(caseData.items[Math.floor(Math.random() * caseData.items.length)].skin);
    }
    const winner = openCase(caseData);
    const winnerIndex = 45;
    strip[winnerIndex] = winner;
    setItems(strip);

    // Animate after render
    requestAnimationFrame(() => {
      if (!stripRef.current) return;
      const target = -(winnerIndex * ITEM_WIDTH) + (window.innerWidth / 2 - ITEM_WIDTH / 2);
      stripRef.current.style.transition = "none";
      stripRef.current.style.transform = "translateX(0px)";
      requestAnimationFrame(() => {
        if (!stripRef.current) return;
        stripRef.current.style.transition = "transform 4.8s cubic-bezier(0.15, 0.7, 0.1, 1)";
        stripRef.current.style.transform = `translateX(${target}px)`;
      });
    });

    setTimeout(() => {
      setResult(winner);
      setSpinning(false);
      try {
        const saved = JSON.parse(localStorage.getItem("cs-inventory") || "[]");
        saved.unshift(winner);
        localStorage.setItem("cs-inventory", JSON.stringify(saved.slice(0, 50)));
      } catch {}
    }, 5000);
  };

  return (
    <div className="bg-[#0a0a12] border border-white/10 rounded-2xl p-6 md:p-8">
      <div className="relative h-44 overflow-hidden rounded-xl bg-black/60 mb-6">
        {/* Center marker */}
        <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-[#00ff9d] -translate-x-1/2 z-20 shadow-[0_0_12px_#00ff9d]" />

        <div
          ref={stripRef}
          className="flex absolute top-0 h-full"
          style={{ willChange: "transform" }}
        >
          {(spinning ? items : []).map((skin, i) => (
            <div
              key={i}
              className="flex-shrink-0 flex flex-col items-center justify-center px-1"
              style={{ width: ITEM_WIDTH }}
            >
              <img
                src={skin.image}
                alt={skin.name}
                className="w-24 h-24 object-contain"
              />
              <div className="text-[11px] font-medium truncate w-full text-center mt-1" style={{ color: skin.color }}>
                {skin.name.split("|").pop()?.trim()}
              </div>
            </div>
          ))}
        </div>

        {!spinning && result && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/70 z-10">
            <img src={result.image} alt={result.name} className="w-28 h-28 object-contain mb-2" />
            <div className="text-lg font-bold" style={{ color: result.color }}>{result.name}</div>
            <div className="text-[#00ff9d] text-xl font-semibold">${result.price.toFixed(2)}</div>
          </div>
        )}

        {!spinning && !result && (
          <div className="absolute inset-0 flex items-center justify-center text-6xl opacity-40">📦</div>
        )}
      </div>

      <button
        onClick={handleOpen}
        disabled={spinning}
        className="w-full max-w-xs mx-auto block px-8 py-4 bg-[#00ff9d] text-black font-bold rounded-xl hover:bg-white transition disabled:opacity-50 text-lg"
      >
        {spinning ? "Opening..." : `Open Case · $${caseData.price.toFixed(2)}`}
      </button>
    </div>
  );
}
