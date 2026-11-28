import { getCaseById } from "@/lib/cases";
import { notFound } from "next/navigation";
import CaseOpener from "@/components/CaseOpener";

export default function CaseDetailPage({ params }: { params: { id: string } }) {
  const caseData = getCaseById(params.id);
  if (!caseData) return notFound();

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-2">{caseData.name}</h1>
        <p className="text-gray-400">{caseData.description}</p>
        <p className="text-cs-accent text-2xl mt-2">${caseData.price.toFixed(2)}</p>
      </div>

      <CaseOpener caseData={caseData} />

      <h2 className="text-2xl font-bold mt-12 mb-6 text-center">Possible Drops</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {caseData.items.map((item) => (
          <div key={item.skin.id} className="bg-white/5 border border-white/10 rounded-xl p-3 text-center">
            <img
              src={item.skin.image}
              alt={item.skin.name}
              className="w-full h-28 object-contain mx-auto mb-2"
            />
            <div className="text-xs font-medium mb-1" style={{ color: item.skin.color }}>
              {item.skin.name}
            </div>
            <div className="text-[10px] text-gray-400 mb-1">{item.chance}%</div>
            <div className="text-cs-accent text-sm">${item.skin.price.toFixed(2)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
