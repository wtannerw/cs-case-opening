"use client";

import { useEffect, useState } from "react";
import { sampleSkins } from "@/lib/cases";

const fakeDrops = [
  { name: "★ Karambit | Fade", price: 1850, color: "#e4ae39" },
  { name: "AWP | Dragon Lore", price: 4200, color: "#eb4b4b" },
  { name: "AK-47 | Redline", price: 14.5, color: "#d32ce6" },
  { name: "M4A4 | Howl", price: 1650, color: "#e4ae39" },
  { name: "AWP | Asiimov", price: 48, color: "#eb4b4b" },
  { name: "USP-S | Kill Confirmed", price: 32, color: "#eb4b4b" },
  { name: "Glock-18 | Water Elemental", price: 9.5, color: "#d32ce6" },
  { name: "AK-47 | Vulcan", price: 85, color: "#eb4b4b" },
];

export default function LiveTicker() {
  const [drops, setDrops] = useState(fakeDrops);

  useEffect(() => {
    const interval = setInterval(() => {
      const next = fakeDrops[Math.floor(Math.random() * fakeDrops.length)];
      setDrops((prev) => [next, ...prev.slice(0, 12)]);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-black/60 border-b border-white/5 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap py-2">
        {[...drops, ...drops].map((d, i) => (
          <div key={i} className="inline-flex items-center gap-2 mx-6 text-sm">
            <span className="text-[#00ff9d]">●</span>
            <span style={{ color: d.color }} className="font-medium">{d.name}</span>
            <span className="text-[#00ff9d] font-bold">${d.price}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
