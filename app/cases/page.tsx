import Link from "next/link";
import { sampleCases } from "@/lib/cases";

export default function CasesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-2">Cases</h1>
      <p className="text-gray-400 mb-8">Choose a case to open. All outcomes are provably fair.</p>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {sampleCases.map((c) => (
          <Link
            key={c.id}
            href={`/cases/${c.id}`}
            className="bg-white/5 border border-white/10 rounded-xl p-4 hover:border-cs-accent/50 transition"
          >
            <div className="aspect-square bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-lg mb-3 flex items-center justify-center text-5xl">
              📦
            </div>
            <h3 className="font-semibold">{c.name}</h3>
            <p className="text-cs-accent text-sm">${c.price.toFixed(2)}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
