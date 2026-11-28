import Link from "next/link";
import { sampleCases } from "@/lib/cases";
import LiveTicker from "@/components/LiveTicker";

export default function Home() {
  return (
    <div className="bg-[#05050a]">
      <LiveTicker />

      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(0,255,157,0.18),transparent_55%)]" />
        <div className="relative z-10 text-center px-4">
          <div className="inline-flex items-center gap-2 mb-8 px-6 py-2 rounded-full border border-[#00ff9d]/40 bg-[#00ff9d]/5 glow-pulse">
            <div className="w-2 h-2 bg-[#00ff9d] rounded-full animate-pulse" />
            <span className="text-[#00ff9d] font-medium">LIVE DROPS</span>
          </div>
          <h1 className="text-7xl md:text-9xl font-black tracking-tighter mb-6">
            CS<span className="text-[#00ff9d]">Open</span>
          </h1>
          <p className="text-2xl text-gray-300 mb-12">Open. Battle. Win.</p>
          <Link
            href="/cases"
            className="inline-block px-14 py-6 bg-[#00ff9d] text-black font-black text-xl rounded-2xl shadow-[0_0_60px_rgba(0,255,157,0.6)] hover:scale-105 transition"
          >
            OPEN CASES
          </Link>
        </div>
      </section>

      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-black text-center mb-16">Featured Cases</h2>
          <div className="grid md:grid-cols-3 gap-10">
            {sampleCases.map((c) => {
              const top = [...c.items].sort((a, b) => b.skin.price - a.skin.price)[0];
              return (
                <Link
                  key={c.id}
                  href={`/cases/${c.id}`}
                  className="glow-card group bg-[#0c0c16] border border-white/10 rounded-3xl overflow-hidden"
                >
                  <div className="aspect-[4/3] bg-gradient-to-b from-[#101018] to-black flex items-center justify-center p-10">
                    <img
                      src={top.skin.image}
                      alt=""
                      className="max-h-52 object-contain animate-float drop-shadow-[0_0_40px_rgba(0,255,157,0.3)]"
                    />
                  </div>
                  <div className="p-8 text-center">
                    <h3 className="text-3xl font-black mb-2">{c.name}</h3>
                    <div className="text-[#00ff9d] text-2xl font-bold">${c.price}</div>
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
