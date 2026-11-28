import Link from "next/link";
import { sampleCases } from "@/lib/cases";

export default function CasesPage() {
  return (
    <div className="bg-[#0b0d12] min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h1 className="text-5xl font-black">CASES</h1>
            <p className="text-gray-400 mt-2">Open now. Win instantly.</p>
          </div>
          <div className="text-sm text-gray-500">
            {sampleCases.length} cases available
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {sampleCases.map((c) => {
            const top = [...c.items].sort((a, b) => b.skin.price - a.skin.price)[0];
            const second = [...c.items].sort((a, b) => b.skin.price - a.skin.price)[1];
            return (
              <Link
                key={c.id}
                href={`/cases/${c.id}`}
                className="group bg-[#141820] rounded-xl overflow-hidden border border-white/5 hover:border-[#00ff9d]/60 hover:shadow-[0_0_25px_rgba(0,255,157,0.15)] transition"
              >
                <div className="aspect-square bg-black/50 relative flex items-center justify-center p-3">
                  <img
                    src={top.skin.image}
                    alt=""
                    className="max-h-32 object-contain group-hover:scale-110 transition z-10"
                  />
                  {second && (
                    <img
                      src={second.skin.image}
                      alt=""
                      className="absolute max-h-20 object-contain opacity-60 -right-2 bottom-2"
                    />
                  )}
                  <div className="absolute top-2 right-2 bg-black/70 text-[#00ff9d] text-xs font-bold px-2 py-1 rounded">
                    ${c.price}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-lg mb-1">{c.name}</h3>
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>Top drop</span>
                    <span className="text-[#00ff9d]">${top.skin.price.toLocaleString()}</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
