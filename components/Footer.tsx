import Link from "next/link";
import { Box } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative z-10 py-16 px-4 md:px-16 border-t border-slate-800">
      <div className="flex flex-col md:flex-row justify-between items-center gap-8 max-w-7xl mx-auto">
        <Link href="/" className="flex items-center gap-2 font-mono text-2xl font-bold text-amber no-underline">
          <div className="w-10 h-10 bg-amber rounded-lg flex items-center justify-center">
            <Box className="w-6 h-6 fill-slate-900" />
          </div>
          WORKFLO
        </Link>
        <ul className="flex flex-wrap gap-8 list-none">
          <li>
            <Link href="#" className="text-slate-400 no-underline text-sm transition-colors hover:text-amber">
              Agents
            </Link>
          </li>
          <li>
            <Link href="#" className="text-slate-400 no-underline text-sm transition-colors hover:text-amber">
              Pricing
            </Link>
          </li>
          <li>
            <Link href="#" className="text-slate-400 no-underline text-sm transition-colors hover:text-amber">
              Documentation
            </Link>
          </li>
          <li>
            <Link href="#" className="text-slate-400 no-underline text-sm transition-colors hover:text-amber">
              Blog
            </Link>
          </li>
          <li>
            <Link href="#" className="text-slate-400 no-underline text-sm transition-colors hover:text-amber">
              Contact
            </Link>
          </li>
        </ul>
        <span className="text-slate-600 text-sm">© 2025 Workflo. All rights reserved.</span>
      </div>
    </footer>
  );
}

