import Link from "next/link";

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-cs-darker via-cs-dark to-transparent opacity-80" />
        <div className="relative z-10 text-center max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            <span className="text-cs-accent">CS</span> Case Opening
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-10">
            Open cases • Battle players • Coinflip • Jackpot<br />
            Real Steam skins. Provably fair.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/cases"
              className="px-8 py-4 bg-cs-accent text-cs-darker font-bold rounded-lg hover:bg-white transition text-lg"
            >
              Open Cases
            </Link>
            <Link
              href="/battles"
              className="px-8 py-4 border border-cs-accent text-cs-accent font-bold rounded-lg hover:bg-cs-accent hover:text-cs-darker transition text-lg"
            >
              Start Battle
            </Link>
          </div>
        </div>
      </section>

      {/* Modes Grid */}
      <section className="py-20 px-4 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">Game Modes</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: "Cases", desc: "Open classic, premium & community cases", href: "/cases", color: "from-yellow-500/20" },
            { title: "Battles", desc: "PvP case battles — highest value wins all", href: "/battles", color: "from-red-500/20" },
            { title: "Coinflip", desc: "1v1 coin flips with skins on the line", href: "/coinflip", color: "from-blue-500/20" },
            { title: "Jackpot", desc: "Multi-player pot — last one standing wins", href: "/jackpot", color: "from-purple-500/20" },
          ].map((mode) => (
            <Link
              key={mode.title}
              href={mode.href}
              className={`block p-6 rounded-xl bg-gradient-to-br ${mode.color} to-transparent border border-white/10 hover:border-cs-accent/50 transition`}
            >
              <h3 className="text-2xl font-bold mb-2">{mode.title}</h3>
              <p className="text-gray-400">{mode.desc}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
