import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Agents() {
  return (
    <section id="solutions" className="relative z-10 py-32 px-4 md:px-16 bg-gradient-to-b from-transparent via-slate-800 to-transparent">
      <div className="text-center max-w-2xl mx-auto mb-20">
        <span className="font-mono text-sm text-amber tracking-widest uppercase mb-4 block">
          The Solution
        </span>
        <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-bold mb-4">
          Hire AI agents built for your industry.
        </h2>
        <p className="text-slate-400 text-lg">
          No-code becomes no-config. You don't see workflow canvases — you fill out a simple form and watch your new hire get to work.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        <div className="bg-slate-900 border border-slate-700 rounded-3xl p-10 relative overflow-hidden transition-all duration-400 hover:-translate-y-2.5 hover:border-amber hover:shadow-[0_30px_60px_rgba(0,0,0,0.4)] group">
          <div className="absolute inset-0 bg-gradient-to-b from-amber/15 to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100" />
          <div className="relative z-10">
            <span className="font-mono text-xs text-amber tracking-wider uppercase mb-6 flex items-center gap-2">
              <span className="w-5 h-0.5 bg-amber" />
              Real Estate
            </span>
            <div className="w-18 h-18 bg-gradient-to-br from-amber to-amber-dark rounded-[18px] flex items-center justify-center text-3xl mb-6 shadow-[0_10px_30px_rgba(245,158,11,0.3)]">
              🏠
            </div>
            <h3 className="text-2xl font-bold mb-3">The Speed-to-Lead Agent</h3>
            <p className="italic text-amber text-base mb-5">"I reply while you sleep."</p>
            <p className="text-slate-400 text-[0.95rem] leading-relaxed mb-6">
              Instantly text new Zillow leads within 30 seconds using human-like language. Qualifies buyers and books Calendly slots automatically.
            </p>
            <ul className="list-none mb-8">
              <li className="flex items-start gap-3 text-sm text-slate-300 mb-3">
                <span className="text-amber font-bold">→</span>
                SMS & WhatsApp integration
              </li>
              <li className="flex items-start gap-3 text-sm text-slate-300 mb-3">
                <span className="text-amber font-bold">→</span>
                Natural, non-robotic conversations
              </li>
              <li className="flex items-start gap-3 text-sm text-slate-300 mb-3">
                <span className="text-amber font-bold">→</span>
                Auto-qualification scoring
              </li>
              <li className="flex items-start gap-3 text-sm text-slate-300 mb-3">
                <span className="text-amber font-bold">→</span>
                Calendar booking included
              </li>
            </ul>
            <Link
              href="#"
              className="inline-flex items-center gap-2 bg-slate-800 border-2 border-slate-600 text-white px-6 py-3.5 rounded-[10px] font-semibold no-underline transition-all w-full justify-center hover:bg-amber hover:border-amber hover:text-slate-900"
            >
              Hire This Agent <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-700 rounded-3xl p-10 relative overflow-hidden transition-all duration-400 hover:-translate-y-2.5 hover:border-amber hover:shadow-[0_30px_60px_rgba(0,0,0,0.4)] group">
          <div className="absolute inset-0 bg-gradient-to-b from-amber/15 to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100" />
          <div className="relative z-10">
            <span className="font-mono text-xs text-amber tracking-wider uppercase mb-6 flex items-center gap-2">
              <span className="w-5 h-0.5 bg-amber" />
              Construction
            </span>
            <div className="w-18 h-18 bg-gradient-to-br from-amber to-amber-dark rounded-[18px] flex items-center justify-center text-3xl mb-6 shadow-[0_10px_30px_rgba(245,158,11,0.3)]">
              🏗️
            </div>
            <h3 className="text-2xl font-bold mb-3">The Digital Foreman</h3>
            <p className="italic text-amber text-base mb-5">"Zero liability, zero admin time."</p>
            <p className="text-slate-400 text-[0.95rem] leading-relaxed mb-6">
              Automatically chases subcontractors for missing compliance docs. Uses Vision AI to read PDFs, verify dates, and file in Google Drive.
            </p>
            <ul className="list-none mb-8">
              <li className="flex items-start gap-3 text-sm text-slate-300 mb-3">
                <span className="text-amber font-bold">→</span>
                W9, COI, & license tracking
              </li>
              <li className="flex items-start gap-3 text-sm text-slate-300 mb-3">
                <span className="text-amber font-bold">→</span>
                SMS/Email follow-up sequences
              </li>
              <li className="flex items-start gap-3 text-sm text-slate-300 mb-3">
                <span className="text-amber font-bold">→</span>
                AI document verification
              </li>
              <li className="flex items-start gap-3 text-sm text-slate-300 mb-3">
                <span className="text-amber font-bold">→</span>
                Auto-filing to cloud storage
              </li>
            </ul>
            <Link
              href="#"
              className="inline-flex items-center gap-2 bg-slate-800 border-2 border-slate-600 text-white px-6 py-3.5 rounded-[10px] font-semibold no-underline transition-all w-full justify-center hover:bg-amber hover:border-amber hover:text-slate-900"
            >
              Hire This Agent <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-700 rounded-3xl p-10 relative overflow-hidden transition-all duration-400 hover:-translate-y-2.5 hover:border-amber hover:shadow-[0_30px_60px_rgba(0,0,0,0.4)] group">
          <div className="absolute inset-0 bg-gradient-to-b from-amber/15 to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100" />
          <div className="relative z-10">
            <span className="font-mono text-xs text-amber tracking-wider uppercase mb-6 flex items-center gap-2">
              <span className="w-5 h-0.5 bg-amber" />
              Hospitality
            </span>
            <div className="w-18 h-18 bg-gradient-to-br from-amber to-amber-dark rounded-[18px] flex items-center justify-center text-3xl mb-6 shadow-[0_10px_30px_rgba(245,158,11,0.3)]">
              🏨
            </div>
            <h3 className="text-2xl font-bold mb-3">The Concierge Agent</h3>
            <p className="italic text-amber text-base mb-5">"5-star service on a 1-star budget."</p>
            <p className="text-slate-400 text-[0.95rem] leading-relaxed mb-6">
              Send pre-arrival WhatsApp messages offering upgrades. Answer FAQs instantly. Mitigate bad reviews before they're posted.
            </p>
            <ul className="list-none mb-8">
              <li className="flex items-start gap-3 text-sm text-slate-300 mb-3">
                <span className="text-amber font-bold">→</span>
                Pre-arrival upsell campaigns
              </li>
              <li className="flex items-start gap-3 text-sm text-slate-300 mb-3">
                <span className="text-amber font-bold">→</span>
                Instant FAQ responses
              </li>
              <li className="flex items-start gap-3 text-sm text-slate-300 mb-3">
                <span className="text-amber font-bold">→</span>
                Review sentiment monitoring
              </li>
              <li className="flex items-start gap-3 text-sm text-slate-300 mb-3">
                <span className="text-amber font-bold">→</span>
                Multi-language support
              </li>
            </ul>
            <Link
              href="#"
              className="inline-flex items-center gap-2 bg-slate-800 border-2 border-slate-600 text-white px-6 py-3.5 rounded-[10px] font-semibold no-underline transition-all w-full justify-center hover:bg-amber hover:border-amber hover:text-slate-900"
            >
              Hire This Agent <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

