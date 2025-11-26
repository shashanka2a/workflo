export default function Problems() {
  return (
    <section id="problems" className="relative z-10 py-32 px-4 md:px-16">
      <span className="font-mono text-sm text-amber tracking-widest uppercase mb-4 block">
        The Problem
      </span>
      <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-bold mb-16 max-w-3xl">
        Your industry runs on manual processes that don't scale.
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-gradient-to-br from-slate-800 to-slate-800/50 border border-slate-700 rounded-[20px] p-10 transition-all duration-400 relative overflow-hidden hover:-translate-y-2 hover:border-slate-600 group">
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-amber to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100" />
          <div className="text-4xl mb-6">🧩</div>
          <h3 className="text-xl font-bold mb-4">The "Horizontal" Trap</h3>
          <p className="text-slate-400 text-base leading-relaxed">
            Generic automation tools (Zapier, Make) force you to become a developer. You don't need "workflow nodes" — you need problems solved.
          </p>
        </div>

        <div className="bg-gradient-to-br from-slate-800 to-slate-800/50 border border-slate-700 rounded-[20px] p-10 transition-all duration-400 relative overflow-hidden hover:-translate-y-2 hover:border-slate-600 group">
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-amber to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100" />
          <div className="text-4xl mb-6">🚫</div>
          <h3 className="text-xl font-bold mb-4">The Non-Technical Gap</h3>
          <p className="text-slate-400 text-base leading-relaxed">
            A General Contractor doesn't want to learn webhooks. A Hotel Manager doesn't care about API keys. They want results, not software lessons.
          </p>
        </div>

        <div className="bg-gradient-to-br from-slate-800 to-slate-800/50 border border-slate-700 rounded-[20px] p-10 transition-all duration-400 relative overflow-hidden hover:-translate-y-2 hover:border-slate-600 group">
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-amber to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100" />
          <div className="text-4xl mb-6">🔗</div>
          <h3 className="text-xl font-bold mb-4">Fragmented Tool Hell</h3>
          <p className="text-slate-400 text-base leading-relaxed">
            You're stitching together 5+ expensive SaaS tools that don't talk to each other. CRM here, safety there, invoicing somewhere else. It's chaos.
          </p>
        </div>
      </div>
    </section>
  );
}

