import Link from "next/link";
import { sampleCases } from "@/lib/cases";
import LiveTicker from "@/components/LiveTicker";

export default function Home() {
  return (
    <div className="bg-[#0b0d12] text-white">
      <LiveTicker />

      {/* Hero Banner */}
      <section className="relative h-[520px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent z-10" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1600')] bg-cover bg-center opacity-40" />
        <div className="relative z-20 h-full flex items-center px-8 md:px-16">
          <div>
            <div className="inline-block px-3 py-1 bg-red-600 text-xs font-bold rounded mb-4">LIVE EVENT</div>
            <h1 className="text-5xl md:text-7xl font-black leading-tight mb-4">
              OPEN CASES<br />WIN BIG
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-md">Provably fair case openings. Instant skins. Real stakes.</p>
            <Link href="/cases" className="inline-block px-10 py-4 bg-[#00ff9d] text-black font-black rounded-lg text-lg hover:bg-white transition">
              START OPENING
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <div className="bg-[#11141a] border-y border-white/5 py-4">
        <div className="max-w-6xl mx-auto flex justify-around text-center text-sm">
          <div><span className="text-[#00ff9d] font-bold">2,841</span> Online</div>
          <div><span className="text-[#00ff9d] font-bold">$4.2M</span> Won Today</div>
          <div><span className="text-[#00ff9d] font-bold">892</span> Battles Live</div>
        </div>
      </div>

      {/* Cases */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-black">HOT CASES</h2>
          <Link href="/cases" className="text-[#00ff9d] text-sm font-bold">VIEW ALL →</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {sampleCases.map((c) => {
            const top = [...c.items].sort((a, b) => b.skin.price - a.skin.price)[0];
            return (
              <Link key={c.id} href={`/cases/${c.id}`} className="group bg-[#141820] rounded-xl overflow-hidden border border-white/5 hover:border-[#00ff9d]/50 transition">
                <div className="aspect-square bg-black/40 flex items-center justify-center p-4">
                  <img src={top.skin.image} alt="" className="max-h-36 object-contain group-hover:scale-110 transition" />
                </div>
                <div className="p-4">
                  <h3 className="font-bold mb-1">{c.name}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-[#00ff9d] font-bold">${c.price}</span>
                    <span className="text-xs text-gray-500">Top ${top.skin.price}</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Modes */}
      <section className="bg-[#11141a] py-16">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-6">
          <Link href="/battles" className="bg-[#1a1f2a] p-8 rounded-2xl border border-white/5 hover:border-red-500/50 transition">
            <h3 className="text-2xl font-black mb-2">BATTLES</h3>
            <p className="text-gray-400">Face other players. Highest value takes all.</p>
          </Link>
          <Link href="/coinflip" className="bg-[#1a1f2a] p-8 rounded-2xl border border-white/5 hover:border-yellow-500/50 transition">
            <h3 className="text-2xl font-black mb-2">COINFLIP</h3>
            <p className="text-gray-400">50/50. Double or nothing.</p>
          </Link>
          <Link href="/jackpot" className="bg-[#1a1f2a] p-8 rounded-2xl border border-white/5 hover:border-purple-500/50 transition">
            <h3 className="text-2xl font-black mb-2">JACKPOT</h3>
            <p className="text-gray-400">One winner takes the entire pot.</p>
          </Link>
        </div>
      </section>
    </div>
  );
}
