import { Box } from "lucide-react";
import Link from "next/link";

export default function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-[1000] px-4 md:px-16 py-4 md:py-6 flex justify-between items-center bg-gradient-to-b from-slate-900 to-transparent backdrop-blur-md">
      <Link href="/" className="flex items-center gap-2 font-mono text-2xl font-bold text-amber no-underline">
        <div className="w-10 h-10 bg-amber rounded-lg flex items-center justify-center">
          <Box className="w-6 h-6 fill-slate-900" />
        </div>
        WORKFLO
      </Link>
      <ul className="hidden md:flex gap-12 list-none">
        <li>
          <Link href="#solutions" className="text-slate-300 no-underline text-[0.95rem] font-medium transition-colors hover:text-amber">
            Agents
          </Link>
        </li>
        <li>
          <Link href="#how-it-works" className="text-slate-300 no-underline text-[0.95rem] font-medium transition-colors hover:text-amber">
            How It Works
          </Link>
        </li>
        <li>
          <Link href="#pricing" className="text-slate-300 no-underline text-[0.95rem] font-medium transition-colors hover:text-amber">
            Pricing
          </Link>
        </li>
      </ul>
      <Link
        href="#"
        className="bg-amber text-slate-900 px-7 py-3 rounded-lg font-semibold no-underline transition-all hover:bg-amber-dark hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(245,158,11,0.3)]"
      >
        Start Hiring →
      </Link>
    </nav>
  );
}

