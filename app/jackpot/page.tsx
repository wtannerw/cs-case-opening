"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { sampleSkins } from "@/lib/cases";
import type { Skin } from "@/lib/types";

type Item = Skin & { uid: string };

type Seat = {
  id: string;
  name: string;
  avatar: string;
  value: number;
  color: string;
  skins: Item[];
};

const PLAYERS = [
  { id: "you", name: "You", avatar: "/avatars/you.jpg" },
  { id: "nova", name: "nova.wav", avatar: "/avatars/nova.jpg" },
  { id: "hood", name: "mid_doors", avatar: "/avatars/hood.jpg" },
  { id: "cap", name: "dust2dad", avatar: "/avatars/cap.jpg" },
];

const COLORS = ["#00ff9d", "#e4b15a", "#6aa8ff", "#ff6b8a"];
const ROUND_MS = 18000;
const BOT_SKINS = ["usp-kill-confirmed", "ak-redline", "awp-asiimov"];

function polar(mid: number, radius: number) {
  const rad = ((mid - 90) * Math.PI) / 180;
  return { x: 50 + Math.cos(rad) * radius, y: 50 + Math.sin(rad) * radius };
}

function arcPath(start: number, sweep: number) {
  const a0 = ((start - 90) * Math.PI) / 180;
  const a1 = ((start + sweep - 90) * Math.PI) / 180;
  const large = sweep > 180 ? 1 : 0;
  const r = 46;
  const x0 = 50 + Math.cos(a0) * r;
  const y0 = 50 + Math.sin(a0) * r;
  const x1 = 50 + Math.cos(a1) * r;
  const y1 = 50 + Math.sin(a1) * r;
  return `M 50 50 L ${x0} ${y0} A ${r} ${r} 0 ${large} 1 ${x1} ${y1} Z`;
}

function readInventory(): Item[] {
  try {
    const parsed = JSON.parse(localStorage.getItem("cs-inventory") || "[]") as Item[];
    return parsed.map((item, i) => ({ ...item, uid: item.uid || `${item.id}-${i}` }));
  } catch {
    return [];
  }
}

function writeInventory(items: Item[]) {
  localStorage.setItem("cs-inventory", JSON.stringify(items));
}

export default function JackpotPage() {
  const [inventory, setInventory] = useState<Item[]>([]);
  const [seats, setSeats] = useState<Seat[]>([]);
  const [picked, setPicked] = useState<string[]>([]);
  const [endsAt, setEndsAt] = useState(0);
  const [now, setNow] = useState(0);
  const [phase, setPhase] = useState<"open" | "spin" | "done">("open");
  const [rotation, setRotation] = useState(0);
  const [winner, setWinner] = useState<Seat | null>(null);
  const spun = useRef(false);

  useEffect(() => {
    setInventory(readInventory());
    setEndsAt(Date.now() + ROUND_MS);
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 200);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (phase !== "open") return;
    const timers = PLAYERS.slice(1).map((bot, i) =>
      window.setTimeout(() => {
        const skin = sampleSkins.find((s) => s.id === BOT_SKINS[i])!;
        const item: Item = { ...skin, uid: `bot-${bot.id}` };
        setSeats((prev) => {
          if (prev.some((s) => s.id === bot.id)) return prev;
          return [
            ...prev,
            {
              id: bot.id,
              name: bot.name,
              avatar: bot.avatar,
              value: skin.price,
              color: COLORS[i + 1],
              skins: [item],
            },
          ];
        });
      }, 900 + i * 1400),
    );
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [phase]);

  const pot = seats.reduce((sum, seat) => sum + seat.value, 0);
  const segments = useMemo(() => {
    let cursor = 0;
    return seats.map((seat) => {
      const sweep = pot > 0 ? (seat.value / pot) * 360 : 0;
      const start = cursor;
      cursor += sweep;
      return { ...seat, start, sweep, mid: start + sweep / 2 };
    });
  }, [seats, pot]);

  const left = endsAt === 0 ? ROUND_MS : Math.max(0, endsAt - now);
  const spinning = phase === "spin" || phase === "done";

  useEffect(() => {
    if (phase !== "open" || left > 0 || seats.length === 0 || spun.current) return;
    spun.current = true;
    const roll = Math.random() * pot;
    let acc = 0;
    let win = seats[0];
    for (const seat of seats) {
      acc += seat.value;
      if (roll <= acc) {
        win = seat;
        break;
      }
    }
    const mid = segments.find((s) => s.id === win.id)?.mid ?? 0;
    const potSkins = seats.flatMap((s) => s.skins);
    setPhase("spin");
    setWinner(win);
    requestAnimationFrame(() => setRotation(5 * 360 + (360 - mid)));
    window.setTimeout(() => {
      setPhase("done");
      if (win.id === "you") {
        const next = [...potSkins.map((skin, i) => ({ ...skin, uid: `win-${Date.now()}-${i}` })), ...readInventory()];
        writeInventory(next);
        setInventory(next);
      }
    }, 5400);
  }, [left, phase, pot, seats, segments]);

  const deposit = () => {
    if (phase !== "open" || picked.length === 0) return;
    const taken = inventory.filter((item) => picked.includes(item.uid));
    if (!taken.length) return;
    const rest = inventory.filter((item) => !picked.includes(item.uid));
    writeInventory(rest);
    setInventory(rest);
    const value = taken.reduce((sum, item) => sum + item.price, 0);
    setSeats((prev) => {
      const existing = prev.find((s) => s.id === "you");
      if (existing) {
        return prev.map((s) =>
          s.id === "you"
            ? { ...s, value: Math.round((s.value + value) * 100) / 100, skins: [...s.skins, ...taken] }
            : s,
        );
      }
      return [
        {
          id: "you",
          name: "You",
          avatar: PLAYERS[0].avatar,
          value: Math.round(value * 100) / 100,
          color: COLORS[0],
          skins: taken,
        },
        ...prev,
      ];
    });
    setPicked([]);
  };

  const restart = () => {
    spun.current = false;
    setSeats([]);
    setWinner(null);
    setPhase("open");
    setRotation(0);
    setPicked([]);
    setEndsAt(Date.now() + ROUND_MS);
    setInventory(readInventory());
  };

  const stakeValue = inventory.filter((item) => picked.includes(item.uid)).reduce((sum, item) => sum + item.price, 0);
  const youChance = pot > 0 ? ((seats.find((s) => s.id === "you")?.value ?? 0) / pot) * 100 : 0;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <section className="bg-[#141820] border border-white/10 rounded-2xl p-5">
          <div className="flex items-end justify-between">
            <div>
              <div className="text-xs tracking-widest text-white/40">POT</div>
              <h1 className="text-5xl font-black text-[#00ff9d]">${pot.toFixed(2)}</h1>
            </div>
            <div className="text-right">
              <div className="text-xs text-white/40">{phase === "open" ? "CLOSES" : phase === "spin" ? "SPINNING" : "PAID"}</div>
              <div className="text-4xl font-black">{phase === "open" ? `${Math.ceil(left / 1000)}s` : "—"}</div>
            </div>
          </div>

          <div className="mt-4 h-2 rounded-full bg-black/40 overflow-hidden">
            <div className="h-full bg-[#00ff9d]" style={{ width: phase === "open" ? `${(left / ROUND_MS) * 100}%` : "0%" }} />
          </div>
          {segments.length > 0 && (
            <div className="mt-2 flex h-2 overflow-hidden rounded-full bg-black/40">
              {segments.map((seg) => (
                <div key={seg.id} style={{ width: `${(seg.sweep / 360) * 100}%`, background: seg.color }} />
              ))}
            </div>
          )}

          <div className="relative mx-auto mt-8 h-80 w-80 sm:h-96 sm:w-96">
            <div className="absolute left-1/2 top-0 z-20 -translate-x-1/2">
              <div className="h-0 w-0 border-x-8 border-t-[14px] border-x-transparent border-t-[#00ff9d]" />
            </div>
            <div
              className="h-full w-full"
              style={{
                transform: `rotate(${rotation}deg)`,
                transition: spinning ? "transform 5.2s cubic-bezier(0.12, 0.72, 0.08, 1)" : "none",
              }}
            >
              <svg viewBox="0 0 100 100" className="h-full w-full">
                <circle cx="50" cy="50" r="49" fill="#0b0e13" />
                {segments.length === 0 ? (
                  <circle cx="50" cy="50" r="46" fill="#1c2430" />
                ) : (
                  segments.map((seg) =>
                    seg.sweep >= 359 ? (
                      <circle key={seg.id} cx="50" cy="50" r="46" fill={seg.color} />
                    ) : (
                      <path key={seg.id} d={arcPath(seg.start, Math.max(seg.sweep, 0.5))} fill={seg.color} />
                    ),
                  )
                )}
              </svg>
              {segments.map((seg) => {
                const pos = polar(seg.mid, 32);
                return (
                  <img
                    key={seg.id}
                    src={seg.avatar}
                    alt=""
                    className="absolute h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full object-cover ring-2 ring-black sm:h-14 sm:w-14"
                    style={{
                      left: `${pos.x}%`,
                      top: `${pos.y}%`,
                      transform: `translate(-50%, -50%) rotate(${-rotation}deg)`,
                      transition: spinning ? "transform 5.2s cubic-bezier(0.12, 0.72, 0.08, 1)" : "none",
                    }}
                  />
                );
              })}
            </div>
            <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-white/10 bg-[#0b0e13] text-center">
              <span className="text-[10px] tracking-widest text-white/40">POT</span>
              <span className="text-xl font-black text-[#00ff9d]">${pot.toFixed(0)}</span>
            </div>
          </div>

          {phase === "done" && winner && (
            <div className="mt-4 rounded-xl border border-[#00ff9d]/40 bg-black/40 p-4 text-center">
              <img src={winner.avatar} alt="" className="mx-auto h-14 w-14 rounded-full object-cover" />
              <div className="mt-2 text-3xl font-black">{winner.name} wins</div>
              <div className="text-[#00ff9d]">
                ${pot.toFixed(2)} in skins{winner.id === "you" ? " — added to your inventory" : ""}
              </div>
              <button onClick={restart} className="mt-3 rounded-full bg-white px-5 py-2 text-sm font-bold text-black">
                Next round
              </button>
            </div>
          )}

          <ul className="mt-6 space-y-2">
            {seats.map((seat) => (
              <li key={seat.id} className="flex items-center gap-3 rounded-lg bg-black/30 px-3 py-2">
                <img src={seat.avatar} alt="" className="h-10 w-10 rounded-full object-cover" />
                <div className="min-w-0 flex-1">
                  <div className="truncate font-medium">{seat.name}</div>
                  <div className="text-xs text-white/40">{seat.skins.length} skin{seat.skins.length === 1 ? "" : "s"}</div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-[#00ff9d]">${seat.value.toFixed(2)}</div>
                  <div className="text-xs text-white/40">{pot ? ((seat.value / pot) * 100).toFixed(1) : "0"}%</div>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <aside className="bg-[#141820] border border-white/10 rounded-2xl p-4">
          <h2 className="text-xl font-black">Stake inventory</h2>
          <p className="mt-1 text-sm text-white/50">
            Skins only, not credits. Your chance is your share of the pot.
            {youChance > 0 ? ` You are at ${youChance.toFixed(1)}%.` : ""}
          </p>
          <div className="mt-4 max-h-96 space-y-2 overflow-auto">
            {inventory.length === 0 && <p className="text-sm text-white/40">Inventory is empty. Open a case first.</p>}
            {inventory.map((item) => {
              const on = picked.includes(item.uid);
              return (
                <button
                  key={item.uid}
                  type="button"
                  disabled={phase !== "open"}
                  onClick={() => setPicked((cur) => (on ? cur.filter((id) => id !== item.uid) : [...cur, item.uid]))}
                  className={`flex w-full items-center gap-3 rounded-lg bg-black/30 px-2 py-2 text-left ${on ? "ring-1 ring-[#00ff9d]" : ""}`}
                >
                  <img src={item.image} alt="" className="h-12 w-14 object-contain" />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm" style={{ color: item.color }}>{item.name}</div>
                    <div className="text-sm font-bold text-[#00ff9d]">${item.price.toFixed(2)}</div>
                  </div>
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={deposit}
            disabled={phase !== "open" || picked.length === 0}
            className="mt-4 w-full rounded-full bg-[#00ff9d] py-3 font-black text-black disabled:opacity-40"
          >
            {picked.length ? `Stake ${picked.length} · $${stakeValue.toFixed(2)}` : "Select skins"}
          </button>
        </aside>
      </div>
    </div>
  );
}
