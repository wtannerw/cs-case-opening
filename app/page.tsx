import Link from "next/link";
import { sampleCases } from "@/lib/cases";
import LiveTicker from "@/components/LiveTicker";

export default function Home() {
  return (
    <div className="bg-[#0a0e17]">
      <LiveTicker />

      <section className="relative min-h-[80vh] flex items-center justify-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(212,175,55,0.12)_0%,_transparent_60%)]" />
        <div className="relative z-10 text-center px-4">
          <div className="inline-block mb-6 px-6 py-2 rounded-full border border-[#d4af37]/40 text-[#d4af37] text-sm tracking-widest">
            LUXURY CASE OPENING
          </div>
          <h1 className="text-7xl md:text-8xl font-serif font-bold tracking-tight mb-6 text-[#f5f0e6]">
            CS<span className="text-[#d4af37]">Open</span>
          </h1>
          <p className="text-xl text-[#c9c2b0] mb-12 max-w-xl mx-auto">
            Refined case openings. Exceptional skins.
          </p>
          <Link
            href="/cases"
            className="inline-block px-12 py-5 bg-gradient-to-r from-[#d4af37] to-[#f0d78c] text-[#0a0e17] font-bold text-lg rounded-full shadow-lg hover:scale-105 transition"
          >
            Enter the Vault
          </Link>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-serif text-center mb-16 text-[#f5f0e6]">Featured Cases</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {sampleCases.map((c) => {
              const top = [...c.items].sort((a, b) => b.skin.price - a.skin.price)[0];
              return (
                <Link key={c.id} href={`/cases/${c.id}`} className="luxury-card rounded-3xl overflow-hidden">
                  <div className="aspect-[4/3] bg-[#0d121c] flex items-center justify-center p-8">
                    <img src={top.skin.image} alt="" className="max-h-48 object-contain animate-float" />
                  </div>
                  <div className="p-6 text-center">
                    <h3 className="text-2xl font-serif mb-2">{c.name}</h3>
                    <div className="text-[#d4af37] text-xl font-semibold">${c.price}</div>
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
