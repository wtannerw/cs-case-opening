export default function JackpotPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-2">Jackpot</h1>
      <p className="text-gray-400 mb-8">Multiple players join the pot. Last survivor or random winner takes all.</p>
      <div className="bg-white/5 border border-white/10 rounded-xl p-8 text-center">
        <p className="text-xl mb-4">Jackpot round starting soon...</p>
        <button className="px-6 py-3 bg-cs-accent text-cs-darker font-bold rounded-lg hover:bg-white transition">
          Join Jackpot
        </button>
      </div>
    </div>
  );
}
