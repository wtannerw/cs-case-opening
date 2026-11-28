import Link from "next/link";
import { sampleCases } from "@/lib/cases";

export default function CasesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <h1 className="text-6xl font-black text-center mb-4">Cases</h1>
      <p className="text-center text-gray-400 mb-16 text-lg">Choose your case</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {sampleCases.map((c) => {
          const topSkins = [...c.items].sort((a, b) => b.skin.price - a.skin.price).slice(0, 3);
          return (
            <Link
              key={c.id}
              href={`/cases/${c.id}`}
              className="glow-card group bg-[#0c0c16] border border-white/10 rounded-3xl overflow-hidden"
            >
              <div className="aspect-square bg-gradient-to-br from-[#0a0a14] to-black relative flex items-center justify-center">
                <div className="flex items-end justify-center -space-x-6">
                  {topSkins.map((item, i) => (
                    <img
                      key={item.skin.id}
                      src={item.skin.image}
                      alt=""
                      className="w-24 h-24 object-contain drop-shadow-2xl"
                      style={{ zIndex: 5 - i, transform: `rotate(${(i - 1) * 10}deg) translateY(${i * 8}px)` }}
                    />
                  ))}
                </div>
              </div>
              <div className="p-6 text-center border-t border-white/5">
                <h3 className="text-2xl font-bold mb-3">{c.name}</h3>
                <div className="inline-block bg-[#00ff9d] text-black font-black px-6 py-2 rounded-full">
                  ${c.price.toFixed(2)}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
