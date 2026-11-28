"use client";

import { useState, useEffect } from "react";

interface Entry {
  id: string;
  name: string;
  value: number;
  chance: number;
  color: string;
  items: number;
}

const bots = [
  { name: "CSGOFastBot", color: "#a855f7" },
  { name: "SkinKing", color: "#f59e0b" },
  { name: "KnifeDrop", color: "#ef4444" },
  { name: "AWPMaster", color: "#3b82f6" },
];

export default function JackpotPage() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [pot, setPot] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [myValue, setMyValue] = useState(0);
  const [winner, setWinner] = useState<string | null>(null);
  const [gameId, setGameId] = useState(1);

  const recalculate = (list: Entry[]) => {
    const total = list.reduce((s, e) => s + e.value, 0);
    list.forEach((e) => (e.chance = total > 0 ? (e.value / total) * 100 : 0));
    setEntries([...list]);
    setPot(total);
  };

  useEffect(() => {
    // Start with some bots
    const initial: Entry[] = bots.slice(0, 3).map((b, i) => ({
      id: `bot-${i}`,
      name: b.name,
      value: Math.floor(Math.random() * 50) + 15,
      chance: 0,
      color: b.color,
      items: Math.floor(Math.random() * 3) + 1,
    }));
    recalculate(initial);
  }, [gameId]);

  useEffect(() => {
    if (winner || timeLeft <= 0) return;
    const id = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(id);
  }, [timeLeft, winner]);

  useEffect(() => {
    if (timeLeft === 0 && !winner && entries.length > 0) {
      const roll = Math.random() * 100;
      let acc = 0;
      for (const e of entries) {
        acc += e.chance;
        if (roll <= acc) {
          setWinner(e.name);
          break;
        }
      }
    }
  }, [timeLeft]);

  const deposit = () => {
    const amount = 20;
    const existing = entries.find((e) => e.name === "You");
    let next = [...entries];
    if (existing) {
      existing.value += amount;
      existing.items += 1;
    } else {
      next.push({
        id: "you",
        name: "You",
        value: amount,
        chance: 0,
        color: "#00ff9d",
        items: 1,
      });
    }
    recalculate(next);
    setMyValue((v) => v + amount);
  };

  const newRound = () => {
    setWinner(null);
    setTimeLeft(60);
    setMyValue(0);
    setGameId((g) => g + 1);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="text-center mb-6">
        <h1 className="text-3xl font-black">JACKPOT</h1>
        <div className="text-xs text-gray-500">Game #{gameId.toString().padStart(3, "0")}</div>
      </div>

      {/* Main pot panel */}
      <div className="bg-[#1a1f2e] border border-white/10 rounded-xl overflow-hidden mb-4">
        <div className="bg-gradient-to-r from-yellow-900/40 to-transparent px-4 py-2 text-sm flex justify-between">
          <span>AT STAKE: <span className="text-yellow-400 font-bold">${pot.toFixed(2)}</span></span>
          <span className="font-mono text-xl">{String(Math.floor(timeLeft / 60)).padStart(2, "0")}:{String(timeLeft % 60).padStart(2, "0")}</span>
        </div>

        {/* Chance bar */}
        <div className="h-8 flex">
          {entries.map((e) => (
            <div
              key={e.id}
              style={{ width: `${e.chance}%`, backgroundColor: e.color }}
              className="h-full flex items-center justify-center text-[10px] font-bold text-black/80"
            >
              {e.chance > 8 ? `${e.chance.toFixed(0)}%` : ""}
            </div>
          ))}
        </div>

        <div className="p-4 flex justify-between items-center">
          <div>
            <div className="text-sm text-gray-400">Your deposit</div>
            <div className="text-xl font-bold text-[#00ff9d]">${myValue.toFixed(2)}</div>
          </div>
          {!winner && (
            <button
              onClick={deposit}
              className="px-6 py-3 bg-yellow-500 hover:bg-yellow-400 text-black font-black rounded-lg"
            >
              DEPOSIT $20
            </button>
          )}
        </div>
      </div>

      {/* Winner banner */}
      {winner && (
        <div className="bg-green-900/50 border border-green-500 rounded-xl p-6 text-center mb-4">
          <div className="text-green-400 font-bold mb-1">WINNER</div>
          <div className="text-3xl font-black">{winner}</div>
          <div className="text-[#00ff9d] mt-1">Wins ${pot.toFixed(2)}</div>
          <button onClick={newRound} className="mt-4 px-5 py-2 bg-white text-black font-bold rounded">
            Start New Round
          </button>
        </div>
      )}

      {/* Player list */}
      <div className="space-y-1">
        {entries.map((e) => (
          <div key={e.id} className="flex items-center gap-3 bg-[#141820] border border-white/5 rounded-lg px-3 py-2">
            <div className="w-2 h-8 rounded" style={{ backgroundColor: e.color }} />
            <div className="flex-1">
              <div className="font-medium text-sm">{e.name}</div>
              <div className="text-xs text-gray-500">{e.items} item{e.items > 1 ? "s" : ""}</div>
            </div>
            <div className="text-right">
              <div className="text-[#00ff9d] font-bold">${e.value.toFixed(2)}</div>
              <div className="text-xs text-gray-400">{e.chance.toFixed(1)}%</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
