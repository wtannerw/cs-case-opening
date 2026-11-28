import Link from "next/link";
import { sampleCases } from "@/lib/cases";
import LiveTicker from "@/components/LiveTicker";

export default function Home() {
  return (
    <div className="bg-[#05050a]">
      <LiveTicker />

      {/* Hero */}
      <section className="relative min-h-[80vh] flex items-center justify-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(0,255,157,0.12)_0%,_transparent_60%)]" />
        <div className="relative z-10 text-center px-4">
          <div className="inline-flex items-center gap-2 mb-6 px-5 py-2 rounded-full bg-[#00ff9d]/10 border border-[#00ff9d]/30">
            <div className="w-2 h-2 bg-[#00ff9d] rounded-full animate-pulse" />
            <span className="text-[#00ff9d] text-sm font-medium">LIVE • 1,842 PLAYERS</span>
          </div>
          <h1 className="text-7xl md:text-9xl font-black tracking-tighter leading-none mb-6">
            CS<span className="text-[#00ff9d]">Open</span>
          </h1>
          <p className="text-2xl text-gray-300 mb-12 max-w-2xl mx-auto">
            Open cases. Win skins. Dominate the leaderboard.
          </p>
          <Link
            href="/cases"
            className="inline-block px-12 py-6 bg-[#00ff9d] text-black font-black text-xl rounded-2xl shadow-[0_0_50px_rgba(0,255,157,0.5)] hover:scale-105 transition"
          >
            START OPENING
          </Link>
        </div>
      </section>

      {/* Featured */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-black text-center mb-16">Featured Cases</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {sampleCases.map((c) => {
              const top = [...c.items].sort((a, b) => b.skin.price - a.skin.price)[0];
              return (
                <Link
                  key={c.id}
                  href={`/cases/${c.id}`}
                  className="glow-card group bg-[#0c0c16] border border-white/10 rounded-3xl overflow-hidden"
                >
                  <div className="aspect-[5/4] bg-gradient-to-b from-[#111122] to-black flex items-center justify-center p-8">
                    <img
                      src={top.skin.image}
                      alt=""
                      className="max-h-56 object-contain animate-float drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)] group-hover:scale-110 transition duration-500"
                    />
                  </div>
                  <div className="p-8 text-center">
                    <h3 className="text-3xl font-black mb-2">{c.name}</h3>
                    <div className="text-[#00ff9d] text-2xl font-bold">${c.price}</div>
                    <div className="text-sm text-gray-500 mt-2">Top: ${top.skin.price.toLocaleString()}</div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
