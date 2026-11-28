import Link from "next/link";
import { sampleCases } from "@/lib/cases";

export default function CasesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-black mb-3">Cases</h1>
        <p className="text-gray-400">Choose your case. All openings are provably fair.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {sampleCases.map((c) => {
          const topSkins = [...c.items]
            .sort((a, b) => b.skin.price - a.skin.price)
            .slice(0, 3);

          return (
            <Link
              key={c.id}
              href={`/cases/${c.id}`}
              className="group bg-[#0c0c14] border border-white/10 rounded-2xl overflow-hidden hover:border-[#00ff9d]/60 hover:shadow-[0_0_30px_rgba(0,255,157,0.15)] transition"
            >
              <div className="aspect-square bg-gradient-to-b from-[#111] to-black relative flex items-center justify-center p-4">
                <div className="flex items-end -space-x-4">
                  {topSkins.map((item, i) => (
                    <img
                      key={item.skin.id}
                      src={item.skin.image}
                      alt=""
                      className="w-16 h-16 md:w-20 md:h-20 object-contain drop-shadow-2xl"
                      style={{ zIndex: 10 - i, transform: `translateY(${i * 4}px) rotate(${(i - 1) * 6}deg)` }}
                    />
                  ))}
                </div>
              </div>
              <div className="p-4 text-center border-t border-white/5">
                <h3 className="font-bold mb-2">{c.name}</h3>
                <div className="inline-flex items-center gap-2 bg-[#00ff9d]/10 text-[#00ff9d] font-bold px-4 py-1.5 rounded-full text-sm">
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
