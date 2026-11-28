import Link from "next/link";
import { sampleCases } from "@/lib/cases";

export default function CasesPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <div className="mb-16">
        <p className="text-[#d4af37] tracking-widest text-sm mb-3">THE COLLECTION</p>
        <h1 className="text-5xl font-serif">Cases</h1>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
        {sampleCases.map((c) => {
          const topSkins = [...c.items].sort((a, b) => b.skin.price - a.skin.price).slice(0, 2);
          return (
            <Link key={c.id} href={`/cases/${c.id}`} className="group">
              <div className="aspect-square bg-[#121826] rounded-3xl mb-6 flex items-center justify-center p-8 border border-white/5 group-hover:border-[#d4af37]/30 transition">
                <div className="flex -space-x-8">
                  {topSkins.map((item) => (
                    <img key={item.skin.id} src={item.skin.image} alt="" className="w-32 h-32 object-contain" />
                  ))}
                </div>
              </div>
              <h3 className="text-2xl font-serif mb-1">{c.name}</h3>
              <p className="text-[#d4af37]">${c.price.toFixed(2)}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
