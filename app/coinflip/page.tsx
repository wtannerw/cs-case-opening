"use client";

import { useState } from "react";

export default function CoinflipPage() {
  const [flips, setFlips] = useState([
    { id: "1", amount: "$12.50", creator: "PlayerOne", status: "Open" },
    { id: "2", amount: "$5.00", creator: "SkinKing", status: "Open" },
  ]);

  const createFlip = () => {
    const id = Date.now().toString();
    setFlips([{ id, amount: "$8.00", creator: "You", status: "Open" }, ...flips]);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold mb-2">Coinflip</h1>
          <p className="text-gray-400">1v1 PvP. Put skins on the line. 50/50 chance.</p>
        </div>
        <button
          onClick={createFlip}
          className="px-6 py-3 bg-cs-accent text-cs-darker font-bold rounded-lg hover:bg-white transition"
        >
          Create Coinflip
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {flips.map((f) => (
          <div key={f.id} className="bg-white/5 border border-white/10 rounded-xl p-6 text-center hover:border-cs-accent/40 transition">
            <div className="text-3xl mb-2">🪙</div>
            <div className="text-2xl font-bold text-cs-accent mb-1">{f.amount}</div>
            <div className="text-sm text-gray-400 mb-4">Created by {f.creator}</div>
            <button className="w-full py-2 bg-cs-accent/20 border border-cs-accent text-cs-accent rounded-lg hover:bg-cs-accent hover:text-cs-darker transition">
              Join Flip
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
