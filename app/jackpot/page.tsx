"use client";

import { useState, useEffect } from "react";

interface Entry {
  id: string;
  name: string;
  value: number;
  chance: number;
  color: string;
}

const fakePlayers = [
  { name: "PlayerOne", color: "#e4ae39" },
  { name: "SkinHunter", color: "#eb4b4b" },
  { name: "KnifeLord", color: "#d32ce6" },
  { name: "AWPGod", color: "#4b69ff" },
  { name: "CaseOpener", color: "#00ff9d" },
];

export default function JackpotPage() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [pot, setPot] = useState(0);
  const [timeLeft, setTimeLeft] = useState(45);
  const [myDeposit, setMyDeposit] = useState(0);
  const [winner, setWinner] = useState<string | null>(null);

  useEffect(() => {
    // Seed some entries
    const initial: Entry[] = fakePlayers.slice(0, 3).map((p, i) => {
      const value = Math.floor(Math.random() * 40) + 10;
      return { id: String(i), name: p.name, value, chance: 0, color: p.color };
    });
    const total = initial.reduce((s, e) => s + e.value, 0);
    initial.forEach((e) => (e.chance = (e.value / total) * 100));
    setEntries(initial);
    setPot(total);
  }, []);

  useEffect(() => {
    if (timeLeft <= 0 || winner) return;
    const t = setInterval(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [timeLeft, winner]);

  useEffect(() => {
    if (timeLeft === 0 && !winner && entries.length > 0) {
      // Pick winner by chance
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
  }, [timeLeft, entries, winner]);

  const deposit = () => {
    const amount = 15;
    const newEntry: Entry = {
      id: Date.now().toString(),
      name: "You",
      value: amount,
      chance: 0,
      color: "#00ff9d",
    };
    const next = [...entries, newEntry];
    const total = next.reduce((s, e) => s + e.value, 0);
    next.forEach((e) => (e.chance = (e.value / total) * 100));
    setEntries(next);
    setPot(total);
    setMyDeposit((d) => d + amount);
  };

  const reset = () => {
    setWinner(null);
    setTimeLeft(45);
    setEntries([]);
    setPot(0);
    setMyDeposit(0);
    // reseed
    const initial: Entry[] = fakePlayers.slice(0, 2).map((p, i) => {
      const value = Math.floor(Math.random() * 30) + 8;
      return { id: String(i), name: p.name, value, chance: 0, color: p.color };
    });
    const total = initial.reduce((s, e) => s + e.value, 0);
    initial.forEach((e) => (e.chance = (e.value / total) * 100));
    setEntries(initial);
    setPot(total);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-4xl font-black text-center mb-8">JACKPOT</h1>

      {/* Pot + Timer */}
      <div className="bg-[#141820] border border-white/10 rounded-2xl p-6 mb-6">
        <div className="flex justify-between items-center mb-4">
          <div>
            <div className="text-sm text-gray-400">CURRENT POT</div>
            <div className="text-4xl font-black text-[#00ff9d]">${pot.toFixed(2)}</div>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-400">TIME LEFT</div>
            <div className="text-4xl font-mono font-bold">{timeLeft}s</div>
          </div>
        </div>

        {/* Visual bar of chances */}
        <div className="h-6 rounded-full overflow-hidden flex bg-black/50">
          {entries.map((e) => (
            <div
              key={e.id}
              style={{ width: `${e.chance}%`, backgroundColor: e.color }}
              className="h-full"
              title={`${e.name}: ${e.chance.toFixed(1)}%`}
            />
          ))}
        </div>
      </div>

      {/* Deposit */}
      {!winner && (
        <div className="bg-[#141820] border border-white/10 rounded-2xl p-6 mb-6 text-center">
          <p className="mb-3">Your deposit this round: <span className="text-[#00ff9d] font-bold">${myDeposit}</span></p>
          <button
            onClick={deposit}
            className="px-8 py-3 bg-yellow-500 text-black font-black rounded-lg hover:bg-yellow-400"
          >
            DEPOSIT $15
          </button>
        </div>
      )}

      {/* Winner */}
      {winner && (
        <div className="bg-green-900/40 border border-green-500 rounded-2xl p-8 text-center mb-6">
          <div className="text-2xl font-black text-green-400 mb-2">WINNER</div>
          <div className="text-4xl font-black">{winner}</div>
          <div className="text-[#00ff9d] text-xl mt-2">Takes the pot of ${pot.toFixed(2)}</div>
          <button onClick={reset} className="mt-6 px-6 py-2 bg-white text-black font-bold rounded">
            New Round
          </button>
        </div>
      )}

      {/* Entries list */}
      <div className="space-y-2">
        {entries.map((e) => (
          <div key={e.id} className="flex items-center justify-between bg-[#141820] border border-white/5 rounded-lg px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: e.color }} />
              <span className="font-medium">{e.name}</span>
            </div>
            <div className="text-right">
              <div className="text-[#00ff9d] font-bold">${e.value}</div>
              <div className="text-xs text-gray-400">{e.chance.toFixed(1)}% chance</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
