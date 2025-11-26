import Link from "next/link";
import { Check } from "lucide-react";

export default function Pricing() {
  return (
    <section id="pricing" className="relative z-10 py-32 px-4 md:px-16 bg-gradient-to-b from-transparent via-slate-800 to-slate-900">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="font-mono text-sm text-amber tracking-widest uppercase mb-4 block">
          Simple Pricing
        </span>
        <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-bold mb-4">
          Hire your first agent today.
        </h2>
        <p className="text-slate-400">Start free. Scale when you're ready.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        <div className="bg-slate-900 border border-slate-700 rounded-3xl p-10 transition-all duration-400 hover:-translate-y-1.5 relative">
          <div className="text-lg font-semibold text-slate-300 mb-2">Starter</div>
          <div className="text-5xl font-extrabold mb-2">
            Free
          </div>
          <p className="text-slate-400 text-[0.95rem] mb-8 pb-8 border-b border-slate-700">
            Try any agent with limited runs. Perfect for testing.
          </p>
          <ul className="list-none mb-8">
            <li className="flex items-center gap-3 text-[0.95rem] text-slate-300 mb-4">
              <Check className="w-5 h-5 text-amber flex-shrink-0" />
              Access to all agents
            </li>
            <li className="flex items-center gap-3 text-[0.95rem] text-slate-300 mb-4">
              <Check className="w-5 h-5 text-amber flex-shrink-0" />
              50 runs per month
            </li>
            <li className="flex items-center gap-3 text-[0.95rem] text-slate-300 mb-4">
              <Check className="w-5 h-5 text-amber flex-shrink-0" />
              Basic analytics
            </li>
            <li className="flex items-center gap-3 text-[0.95rem] text-slate-300 mb-4">
              <Check className="w-5 h-5 text-amber flex-shrink-0" />
              Email support
            </li>
          </ul>
          <Link
            href="#"
            className="block text-center py-4 rounded-[10px] font-semibold no-underline transition-all bg-slate-800 text-white border border-slate-600 hover:border-amber hover:text-amber"
          >
            Get Started
          </Link>
        </div>

        <div className="bg-slate-900 border-2 border-amber rounded-3xl p-10 transition-all duration-400 hover:-translate-y-1.5 relative md:scale-105">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber text-slate-900 px-4 py-1.5 rounded-full text-xs font-bold tracking-wider">
            MOST POPULAR
          </div>
          <div className="text-lg font-semibold text-slate-300 mb-2">Pro</div>
          <div className="text-5xl font-extrabold mb-2">
            $99<span className="text-base font-normal text-slate-400">/mo</span>
          </div>
          <p className="text-slate-400 text-[0.95rem] mb-8 pb-8 border-b border-slate-700">
            Unlimited runs with full features. Most popular choice.
          </p>
          <ul className="list-none mb-8">
            <li className="flex items-center gap-3 text-[0.95rem] text-slate-300 mb-4">
              <Check className="w-5 h-5 text-amber flex-shrink-0" />
              Unlimited runs
            </li>
            <li className="flex items-center gap-3 text-[0.95rem] text-slate-300 mb-4">
              <Check className="w-5 h-5 text-amber flex-shrink-0" />
              Custom branding
            </li>
            <li className="flex items-center gap-3 text-[0.95rem] text-slate-300 mb-4">
              <Check className="w-5 h-5 text-amber flex-shrink-0" />
              Advanced integrations
            </li>
            <li className="flex items-center gap-3 text-[0.95rem] text-slate-300 mb-4">
              <Check className="w-5 h-5 text-amber flex-shrink-0" />
              Priority support
            </li>
            <li className="flex items-center gap-3 text-[0.95rem] text-slate-300 mb-4">
              <Check className="w-5 h-5 text-amber flex-shrink-0" />
              Yardi & Procore access
            </li>
          </ul>
          <Link
            href="#"
            className="block text-center py-4 rounded-[10px] font-semibold no-underline transition-all bg-amber text-slate-900 hover:bg-amber-dark"
          >
            Start Free Trial
          </Link>
        </div>

        <div className="bg-slate-900 border border-slate-700 rounded-3xl p-10 transition-all duration-400 hover:-translate-y-1.5 relative">
          <div className="text-lg font-semibold text-slate-300 mb-2">Enterprise</div>
          <div className="text-5xl font-extrabold mb-2">
            $199<span className="text-base font-normal text-slate-400">/mo</span>
          </div>
          <p className="text-slate-400 text-[0.95rem] mb-8 pb-8 border-b border-slate-700">
            White-glove setup and dedicated support for large teams.
          </p>
          <ul className="list-none mb-8">
            <li className="flex items-center gap-3 text-[0.95rem] text-slate-300 mb-4">
              <Check className="w-5 h-5 text-amber flex-shrink-0" />
              Everything in Pro
            </li>
            <li className="flex items-center gap-3 text-[0.95rem] text-slate-300 mb-4">
              <Check className="w-5 h-5 text-amber flex-shrink-0" />
              White-glove setup
            </li>
            <li className="flex items-center gap-3 text-[0.95rem] text-slate-300 mb-4">
              <Check className="w-5 h-5 text-amber flex-shrink-0" />
              Custom agent development
            </li>
            <li className="flex items-center gap-3 text-[0.95rem] text-slate-300 mb-4">
              <Check className="w-5 h-5 text-amber flex-shrink-0" />
              Dedicated account manager
            </li>
            <li className="flex items-center gap-3 text-[0.95rem] text-slate-300 mb-4">
              <Check className="w-5 h-5 text-amber flex-shrink-0" />
              SLA guarantee
            </li>
          </ul>
          <Link
            href="#"
            className="block text-center py-4 rounded-[10px] font-semibold no-underline transition-all bg-slate-800 text-white border border-slate-600 hover:border-amber hover:text-amber"
          >
            Contact Sales
          </Link>
        </div>
      </div>
    </section>
  );
}

