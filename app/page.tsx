import Link from "next/link";
import { sampleCases } from "@/lib/cases";
import LiveTicker from "@/components/LiveTicker";

export default function Home() {
  return (
    <div className="bg-[#0a0e17] text-[#f5f0e6]">
      <LiveTicker />

      {/* Hero */}
      <section className="relative pt-20 pb-32 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-[#d4af37] tracking-[0.3em] text-sm mb-6">EST. 2026</p>
          <h1 className="text-6xl md:text-8xl font-serif font-light leading-none mb-8">
            The Art of<br />
            <span className="font-normal text-[#d4af37]">Case Opening</span>
          </h1>
          <p className="text-lg text-[#c9c2b0] max-w-xl mx-auto mb-12">
            A curated collection of CS2 cases. Precision odds. Exceptional skins.
          </p>
          <div className="flex gap-6 justify-center">
            <Link href="/cases" className="px-10 py-4 bg-[#d4af37] text-[#0a0e17] font-medium rounded-full">
              Browse Cases
            </Link>
            <Link href="/battles" className="px-10 py-4 border border-[#d4af37]/50 text-[#d4af37] rounded-full">
              Enter Battle
            </Link>
          </div>
        </div>
      </section>

      {/* Cases Grid */}
      <section className="px-6 pb-32">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <h2 className="text-4xl font-serif">Collection</h2>
            <Link href="/cases" className="text-[#d4af37] text-sm tracking-wider">VIEW ALL</Link>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {sampleCases.map((c) => {
              const top = [...c.items].sort((a, b) => b.skin.price - a.skin.price)[0];
              return (
                <Link key={c.id} href={`/cases/${c.id}`} className="group">
                  <div className="aspect-[3/4] bg-[#121826] rounded-2xl overflow-hidden mb-6 border border-white/5 group-hover:border-[#d4af37]/40 transition">
                    <div className="h-full flex items-center justify-center p-10">
                      <img src={top.skin.image} alt="" className="max-h-64 object-contain group-hover:scale-105 transition duration-500" />
                    </div>
                  </div>
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-xl font-serif">{c.name}</h3>
                    <span className="text-[#d4af37]">${c.price}</span>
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
