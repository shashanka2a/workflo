import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="relative z-10 py-32 px-4 md:px-16 text-center">
      <div className="max-w-4xl mx-auto bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-[32px] p-12 md:p-20 relative overflow-hidden">
        <div className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] bg-[radial-gradient(circle,rgba(245,158,11,0.15)_0%,transparent_50%)] animate-spin-slow" />
        <div className="relative z-10">
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-bold mb-4">
            Ready to hire your first digital employee?
          </h2>
          <p className="text-slate-400 text-lg mb-10 max-w-lg mx-auto">
            Join hundreds of operators in the Built World who are saving 20+ hours per week.
          </p>
          <Link
            href="#"
            className="inline-flex items-center gap-2 bg-amber text-slate-900 px-8 py-4 rounded-[10px] font-semibold text-lg no-underline transition-all hover:bg-amber-dark hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(245,158,11,0.35)]"
          >
            Browse the Marketplace
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

