"use client";

import { useState, useRef, useEffect } from "react";
import { Case, Skin } from "@/lib/types";
import { openCase } from "@/lib/cases";

const ITEM_WIDTH = 150;
const TOTAL_ITEMS = 70;
const WINNER_INDEX = 50;

function playTone(freq: number, duration: number, type: OscillatorType = "sine") {
  try {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch {}
}

export default function CaseOpener({ caseData }: { caseData: Case }) {
  const [result, setResult] = useState<Skin | null>(null);
  const [spinning, setSpinning] = useState(false);
  const [items, setItems] = useState<Skin[]>([]);
  const [showParticles, setShowParticles] = useState(false);
  const stripRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleOpen = () => {
    if (spinning) return;

    playTone(400, 0.1, "square");

    const winner = openCase(caseData);
    const strip: Skin[] = Array.from({ length: TOTAL_ITEMS }, () =>
      caseData.items[Math.floor(Math.random() * caseData.items.length)].skin
    );
    strip[WINNER_INDEX] = winner;

    setItems(strip);
    setResult(null);
    setSpinning(true);
    setShowParticles(false);

    setTimeout(() => {
      const stripEl = stripRef.current;
      const containerEl = containerRef.current;
      if (!stripEl || !containerEl) return;

      const containerWidth = containerEl.clientWidth;
      const targetTranslate = -(WINNER_INDEX * ITEM_WIDTH) + (containerWidth / 2 - ITEM_WIDTH / 2);

      stripEl.style.transition = "none";
      stripEl.style.transform = "translateX(0px)";
      stripEl.offsetHeight;
      stripEl.style.transition = "transform 5.2s cubic-bezier(0.08, 0.7, 0.05, 1)";
      stripEl.style.transform = `translateX(${targetTranslate}px)`;
    }, 50);

    setTimeout(() => {
      setResult(winner);
      setSpinning(false);
      setShowParticles(true);
      playTone(winner.price > 50 ? 880 : 523, 0.4, "sine");
      setTimeout(() => playTone(winner.price > 50 ? 1100 : 659, 0.3, "sine"), 150);

      try {
        const inv = JSON.parse(localStorage.getItem("cs-inventory") || "[]");
        inv.unshift(winner);
        localStorage.setItem("cs-inventory", JSON.stringify(inv.slice(0, 50)));
      } catch {}
    }, 5400);
  };

  return (
    <div className="bg-[#0c0c16] border border-white/10 rounded-3xl p-6 relative overflow-hidden">
      {showParticles && (
        <div className="absolute inset-0 pointer-events-none z-50">
          {Array.from({ length: 30 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 rounded-full animate-ping"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                backgroundColor: result?.color || "#00ff9d",
                animationDelay: `${Math.random() * 0.5}s`,
                animationDuration: `${1 + Math.random()}s`,
              }}
            />
          ))}
        </div>
      )}

      <div ref={containerRef} className="relative h-52 overflow-hidden rounded-2xl bg-black/80 mb-6">
        <div className="absolute left-1/2 top-0 bottom-0 w-[3px] bg-[#00ff9d] -translate-x-1/2 z-30 shadow-[0_0_20px_#00ff9d]" />

        <div ref={stripRef} className="flex absolute top-0 h-full" style={{ willChange: "transform" }}>
          {items.map((skin, idx) => (
            <div key={idx} className="flex-shrink-0 flex flex-col items-center justify-center" style={{ width: ITEM_WIDTH }}>
              <img src={skin.image} alt="" className="w-32 h-32 object-contain" />
              <div className="text-xs font-medium truncate w-full text-center mt-1" style={{ color: skin.color }}>
                {skin.name.split("|").pop()?.trim()}
              </div>
            </div>
          ))}
        </div>

        {!spinning && result && (
          <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center z-40">
            <img src={result.image} alt="" className="w-36 h-36 object-contain mb-3 animate-float" />
            <div className="text-2xl font-black" style={{ color: result.color }}>{result.name}</div>
            <div className="text-[#00ff9d] text-3xl font-black mt-1">${result.price.toFixed(2)}</div>
          </div>
        )}

        {!spinning && !result && (
          <div className="absolute inset-0 flex items-center justify-center text-7xl opacity-20">📦</div>
        )}
      </div>

      <button
        onClick={handleOpen}
        disabled={spinning}
        className="w-full max-w-sm mx-auto block py-5 bg-[#00ff9d] text-black font-black text-lg rounded-2xl hover:scale-105 disabled:opacity-50 transition shadow-[0_0_30px_rgba(0,255,157,0.4)]"
      >
        {spinning ? "SPINNING..." : `OPEN CASE · $${caseData.price.toFixed(2)}`}
      </button>
    </div>
  );
}
