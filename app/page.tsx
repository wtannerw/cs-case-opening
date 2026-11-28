import Link from "next/link";
import { sampleCases } from "@/lib/cases";

export default function Home() {
  return (
    <div className="relative">
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0015] via-[#05050a] to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#00ff9d]/10 via-transparent to-transparent" />
        
        <div className="relative z-10 text-center px-4 max-w-5xl">
          <div className="inline-block px-4 py-1 bg-[#00ff9d]/10 border border-[#00ff9d]/30 rounded-full text-[#00ff9d] text-sm mb-6">
            LIVE DROPS • PROVABLY FAIR
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-4">
            <span className="text-white">CS</span>
            <span className="text-[#00ff9d]">Open</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Open cases. Battle players. Win real CS2 skins.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/cases"
              className="px-8 py-4 bg-[#00ff9d] text-black font-bold rounded-xl hover:bg-white transition text-lg shadow-[0_0_30px_rgba(0,255,157,0.3)]"
            >
              Open Cases
            </Link>
            <Link
              href="/battles"
              className="px-8 py-4 border-2 border-[#00ff9d] text-[#00ff9d] font-bold rounded-xl hover:bg-[#00ff9d] hover:text-black transition text-lg"
            >
              Start Battle
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Cases */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-2">Featured Cases</h2>
        <p className="text-gray-400 text-center mb-10">Highest value drops</p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {sampleCases.map((c) => {
            const topSkin = [...c.items].sort((a, b) => b.skin.price - a.skin.price)[0];
            return (
              <Link
                key={c.id}
                href={`/cases/${c.id}`}
                className="group relative bg-[#0c0c14] border border-white/10 rounded-2xl overflow-hidden hover:border-[#00ff9d]/60 transition"
              >
                <div className="aspect-[4/3] bg-gradient-to-br from-black to-[#111] flex items-center justify-center p-6 relative">
                  <img
                    src={topSkin.skin.image}
                    alt={topSkin.skin.name}
                    className="max-h-40 object-contain drop-shadow-2xl group-hover:scale-110 transition duration-300"
                  />
                  <div className="absolute top-3 right-3 text-xs bg-black/70 px-2 py-1 rounded text-[#00ff9d]">
                    ${c.price}
                  </div>
                </div>
                <div className="p-4 text-center">
                  <h3 className="font-bold text-lg">{c.name}</h3>
                  <p className="text-xs text-gray-400 mt-1">Up to ${topSkin.skin.price.toLocaleString()}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Modes */}
      <section className="py-16 px-4 bg-black/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-10">Game Modes</h2>
          <div className="grid md:grid-cols-4 gap-4">
            {[
              { title: "Cases", href: "/cases", desc: "Open & win skins" },
              { title: "Battles", href: "/battles", desc: "PvP highest value" },
              { title: "Coinflip", href: "/coinflip", desc: "1v1 50/50" },
              { title: "Jackpot", href: "/jackpot", desc: "Last one wins" },
            ].map((m) => (
              <Link
                key={m.title}
                href={m.href}
                className="bg-[#0c0c14] border border-white/10 rounded-xl p-6 text-center hover:border-[#00ff9d]/40 transition"
              >
                <h3 className="text-xl font-bold mb-1">{m.title}</h3>
                <p className="text-sm text-gray-400">{m.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
