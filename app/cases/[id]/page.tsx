import { getCaseById, openCase } from "@/lib/cases";
import { notFound } from "next/navigation";
import CaseOpener from "@/components/CaseOpener";

export default function CaseDetailPage({ params }: { params: { id: string } }) {
  const caseData = getCaseById(params.id);
  if (!caseData) notFound();

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-2">{caseData.name}</h1>
      <p className="text-gray-400 mb-2">{caseData.description}</p>
      <p className="text-cs-accent text-xl mb-8">${caseData.price.toFixed(2)}</p>

      <CaseOpener caseData={caseData} />

      <h2 className="text-2xl font-bold mt-12 mb-4">Possible Drops</h2>
      <div className="space-y-2">
        {caseData.items.map((item) => (
          <div key={item.skin.id} className="flex items-center justify-between bg-white/5 p-3 rounded-lg">
            <div>
              <span className="font-medium" style={{ color: item.skin.color }}>{item.skin.name}</span>
              <span className="text-gray-500 ml-2 text-sm">({item.skin.rarity})</span>
            </div>
            <div className="text-right">
              <div className="text-cs-accent">${item.skin.price.toFixed(2)}</div>
              <div className="text-xs text-gray-500">{item.chance}%</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
