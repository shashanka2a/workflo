export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative z-10 py-32 px-4 md:px-16">
      <span className="font-mono text-sm text-amber tracking-widest uppercase mb-4 block">
        How It Works
      </span>
      <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-bold mb-16">
        Hire in 4 steps. No code required.
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
        <div className="text-center relative">
          <div className="w-20 h-20 bg-slate-800 border-2 border-amber rounded-full flex items-center justify-center font-mono text-2xl font-bold text-amber mx-auto mb-6">
            01
          </div>
          <h4 className="text-xl font-bold mb-3">Browse</h4>
          <p className="text-slate-400 text-[0.95rem] leading-relaxed">
            Explore our marketplace of pre-built agents designed for your industry.
          </p>
        </div>

        <div className="text-center relative">
          <div className="w-20 h-20 bg-slate-800 border-2 border-amber rounded-full flex items-center justify-center font-mono text-2xl font-bold text-amber mx-auto mb-6">
            02
          </div>
          <h4 className="text-xl font-bold mb-3">Configure</h4>
          <p className="text-slate-400 text-[0.95rem] leading-relaxed">
            Fill out a simple form — your business name, preferences, API keys. That's it.
          </p>
        </div>

        <div className="text-center relative">
          <div className="w-20 h-20 bg-slate-800 border-2 border-amber rounded-full flex items-center justify-center font-mono text-2xl font-bold text-amber mx-auto mb-6">
            03
          </div>
          <h4 className="text-xl font-bold mb-3">Hire</h4>
          <p className="text-slate-400 text-[0.95rem] leading-relaxed">
            Click "Hire" and your agent is deployed instantly. No waiting, no onboarding.
          </p>
        </div>

        <div className="text-center relative">
          <div className="w-20 h-20 bg-slate-800 border-2 border-amber rounded-full flex items-center justify-center font-mono text-2xl font-bold text-amber mx-auto mb-6">
            04
          </div>
          <h4 className="text-xl font-bold mb-3">Monitor</h4>
          <p className="text-slate-400 text-[0.95rem] leading-relaxed">
            Track performance in real-time. See leads handled, docs verified, revenue generated.
          </p>
        </div>
      </div>
    </section>
  );
}

