import Link from "next/link";
import { sampleCases } from "@/lib/cases";

export default function CasesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-2">Cases</h1>
      <p className="text-gray-400 text-center mb-10">Open cases and win CS2 skins</p>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {sampleCases.map((c) => {
          // Show the top 3 highest value skins from the case as a preview
          const previewSkins = [...c.items]
            .sort((a, b) => b.skin.price - a.skin.price)
            .slice(0, 3);

          return (
            <Link
              key={c.id}
              href={`/cases/${c.id}`}
              className="group bg-[#0f0f18] border border-white/10 rounded-2xl overflow-hidden hover:border-[#00ff9d]/50 transition"
            >
              <div className="aspect-square bg-gradient-to-br from-black to-[#111] relative flex items-center justify-center p-4">
                <div className="flex -space-x-6">
                  {previewSkins.map((item, i) => (
                    <img
                      key={item.skin.id}
                      src={item.skin.image}
                      alt={item.skin.name}
                      className="w-20 h-20 object-contain drop-shadow-2xl"
                      style={{ zIndex: 10 - i, transform: `rotate(${(i - 1) * 8}deg)` }}
                    />
                  ))}
                </div>
                <div className="absolute bottom-2 left-2 right-2 text-center">
                  <span className="text-[10px] bg-black/70 px-2 py-0.5 rounded text-gray-300">
                    {c.items.length} skins
                  </span>
                </div>
              </div>
              <div className="p-4 text-center">
                <h3 className="font-semibold mb-2">{c.name}</h3>
                <span className="inline-block bg-[#00ff9d]/15 text-[#00ff9d] font-bold px-4 py-1.5 rounded-full text-sm">
                  ${c.price.toFixed(2)}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
