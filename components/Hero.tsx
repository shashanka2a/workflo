import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center px-4 md:px-16 py-32 z-10">
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 bg-slate-800 border border-slate-700 px-4 py-2 rounded-full text-sm text-slate-300 mb-8 animate-[fadeInUp_0.8s_ease-out]">
          <span className="w-2 h-2 bg-amber rounded-full animate-[pulse_2s_infinite]" />
          Now hiring AI employees for the Built World
        </div>
        <h1 className="text-[clamp(3rem,7vw,5.5rem)] font-extrabold leading-[1.05] mb-6 animate-[fadeInUp_0.8s_ease-out_0.1s_both]">
          Your <span className="text-amber relative after:content-[''] after:absolute after:bottom-[0.1em] after:left-0 after:right-0 after:h-[0.15em] after:bg-amber after:opacity-30 after:rounded-sm">Digital Workforce</span> is Ready to Clock In
        </h1>
        <p className="text-[1.35rem] text-slate-400 max-w-[600px] mb-12 leading-[1.7] animate-[fadeInUp_0.8s_ease-out_0.2s_both]">
          Pre-built AI agents for Real Estate, Construction, and Hospitality. No code. No config. Just outcomes.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 animate-[fadeInUp_0.8s_ease-out_0.3s_both]">
          <Link
            href="#"
            className="bg-amber text-slate-900 px-8 py-4 rounded-[10px] font-semibold text-lg no-underline inline-flex items-center gap-2 transition-all hover:bg-amber-dark hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(245,158,11,0.35)]"
          >
            Browse Agents
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            href="#"
            className="bg-transparent text-white px-8 py-4 rounded-[10px] font-semibold text-lg no-underline inline-flex items-center gap-2 border-2 border-slate-600 transition-all hover:border-amber hover:text-amber"
          >
            Watch Demo
          </Link>
        </div>
      </div>

      <div className="hidden xl:block absolute right-16 top-1/2 -translate-y-1/2 w-[500px] h-[600px]">
        <div className="absolute top-0 right-0 bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl p-6 w-[280px] shadow-[0_20px_60px_rgba(0,0,0,0.4)] transition-all duration-400 hover:scale-105 hover:border-amber hover:shadow-[0_25px_70px_rgba(0,0,0,0.5),0_0_30px_rgba(245,158,11,0.15)] animate-[float_6s_ease-in-out_infinite]">
          <div className="w-14 h-14 bg-amber/15 border-2 border-amber rounded-[14px] flex items-center justify-center mb-4 text-2xl">
            🏗️
          </div>
          <h4 className="text-lg font-bold mb-2">The Digital Foreman</h4>
          <p className="text-sm text-slate-400 leading-relaxed">
            Auto-chasing subcontractors for missing W9s and insurance docs.
          </p>
          <div className="flex items-center gap-2 mt-4 text-xs text-amber font-mono">
            <span className="w-2 h-2 bg-[#10B981] rounded-full animate-[pulse_1.5s_infinite]" />
            Active • 847 docs verified
          </div>
        </div>
        <div className="absolute top-[180px] right-[180px] bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl p-6 w-[280px] shadow-[0_20px_60px_rgba(0,0,0,0.4)] transition-all duration-400 hover:scale-105 hover:border-amber hover:shadow-[0_25px_70px_rgba(0,0,0,0.5),0_0_30px_rgba(245,158,11,0.15)] animate-[float_6s_ease-in-out_infinite_1s]">
          <div className="w-14 h-14 bg-amber/15 border-2 border-amber rounded-[14px] flex items-center justify-center mb-4 text-2xl">
            🏠
          </div>
          <h4 className="text-lg font-bold mb-2">Speed-to-Lead Agent</h4>
          <p className="text-sm text-slate-400 leading-relaxed">
            Responding to Zillow leads in under 30 seconds, 24/7.
          </p>
          <div className="flex items-center gap-2 mt-4 text-xs text-amber font-mono">
            <span className="w-2 h-2 bg-[#10B981] rounded-full animate-[pulse_1.5s_infinite]" />
            Active • 2.3k leads handled
          </div>
        </div>
        <div className="absolute bottom-[50px] right-10 bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl p-6 w-[280px] shadow-[0_20px_60px_rgba(0,0,0,0.4)] transition-all duration-400 hover:scale-105 hover:border-amber hover:shadow-[0_25px_70px_rgba(0,0,0,0.5),0_0_30px_rgba(245,158,11,0.15)] animate-[float_6s_ease-in-out_infinite_2s]">
          <div className="w-14 h-14 bg-amber/15 border-2 border-amber rounded-[14px] flex items-center justify-center mb-4 text-2xl">
            🏨
          </div>
          <h4 className="text-lg font-bold mb-2">The Concierge</h4>
          <p className="text-sm text-slate-400 leading-relaxed">
            Answering guest FAQs and upselling room upgrades via WhatsApp.
          </p>
          <div className="flex items-center gap-2 mt-4 text-xs text-amber font-mono">
            <span className="w-2 h-2 bg-[#10B981] rounded-full animate-[pulse_1.5s_infinite]" />
            Active • $12k upsold
          </div>
        </div>
      </div>

    </section>
  );
}

