import { getCaseById } from "@/lib/cases";
import { notFound } from "next/navigation";
import CaseOpener from "@/components/CaseOpener";

export default function CaseDetailPage({ params }: { params: { id: string } }) {
  const caseData = getCaseById(params.id);
  if (!caseData) notFound();

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-2">{caseData.name}</h1>
        <p className="text-gray-400">{caseData.description}</p>
        <p className="text-cs-accent text-2xl mt-2">${caseData.price.toFixed(2)}</p>
      </div>

      <CaseOpener caseData={caseData} />

      <h2 className="text-2xl font-bold mt-14 mb-6 text-center">Possible Drops</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {caseData.items.map((item) => (
          <div
            key={item.skin.id}
            className="bg-[#0f0f18] border border-white/10 rounded-xl p-3 text-center hover:border-cs-accent/40 transition"
          >
            <div className="relative aspect-square mb-2 flex items-center justify-center">
              <img
                src={item.skin.image}
                alt={item.skin.name}
                className="max-h-28 object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.opacity = "0.4";
                }}
              />
              <div className="absolute top-1 right-1 text-[10px] bg-black/70 px-1.5 py-0.5 rounded text-gray-300">
                {item.chance}%
              </div>
            </div>
            <div className="text-xs font-medium leading-tight mb-1" style={{ color: item.skin.color }}>
              {item.skin.name}
            </div>
            <div className="text-cs-accent text-sm font-semibold">${item.skin.price.toFixed(2)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
