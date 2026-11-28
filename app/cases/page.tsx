import Link from "next/link";
import { sampleCases } from "@/lib/cases";

export default function CasesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-2">Cases</h1>
      <p className="text-gray-400 text-center mb-10">Open cases and win CS2 skins</p>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {sampleCases.map((c) => (
          <Link
            key={c.id}
            href={`/cases/${c.id}`}
            className="group bg-[#0f0f18] border border-white/10 rounded-2xl p-4 hover:border-[#00ff9d]/50 transition"
          >
            <div className="aspect-square bg-gradient-to-br from-yellow-500/10 to-orange-500/10 rounded-xl mb-3 flex items-center justify-center text-6xl group-hover:scale-105 transition">
              📦
            </div>
            <h3 className="font-semibold text-center mb-2">{c.name}</h3>
            <div className="text-center">
              <span className="inline-block bg-[#00ff9d]/15 text-[#00ff9d] font-bold px-4 py-1.5 rounded-full text-sm">
                ${c.price.toFixed(2)}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
