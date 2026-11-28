"use client";

import { useState } from "react";

export default function BattlesPage() {
  const [battles, setBattles] = useState([
    { id: "1", cases: "Starter x3", players: "2/4", value: "$1.50", status: "Waiting" },
    { id: "2", cases: "Premium x1", players: "1/2", value: "$5.00", status: "Waiting" },
  ]);

  const createBattle = () => {
    const id = Date.now().toString();
    setBattles([{ id, cases: "Starter x2", players: "1/4", value: "$1.00", status: "Waiting" }, ...battles]);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold mb-2">Case Battles</h1>
          <p className="text-gray-400">Open the same cases. Highest total value takes everything.</p>
        </div>
        <button
          onClick={createBattle}
          className="px-6 py-3 bg-cs-accent text-cs-darker font-bold rounded-lg hover:bg-white transition"
        >
          Create Battle
        </button>
      </div>

      <div className="space-y-4">
        {battles.map((b) => (
          <div key={b.id} className="bg-white/5 border border-white/10 rounded-xl p-5 flex items-center justify-between hover:border-cs-accent/40 transition">
            <div>
              <div className="font-semibold text-lg">{b.cases}</div>
              <div className="text-sm text-gray-400">{b.players} players • {b.value}</div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-cs-accent text-sm">{b.status}</span>
              <button className="px-4 py-2 border border-cs-accent text-cs-accent rounded-lg hover:bg-cs-accent hover:text-cs-darker transition text-sm">
                Join
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
