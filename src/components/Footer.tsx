import React from 'react';
import { ArrowUp, Terminal, Code2, Heart } from 'lucide-react';
import { PORTFOLIO_DATA } from '../lib/data';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 border-t border-slate-800/80 bg-[#030712]/90 relative z-10 font-mono text-xs text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-cyan-950 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Terminal className="w-3.5 h-3.5" />
          </div>
          <span>
            Crafted with passion by <strong className="text-slate-200">{PORTFOLIO_DATA.hero.name}</strong>
          </span>
        </div>

        <div className="text-slate-500 text-center sm:text-right">
          Next.js • React Three Fiber • Framer Motion • Tailwind CSS
        </div>

        <button
          onClick={scrollToTop}
          className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-500/40 text-slate-400 hover:text-cyan-400 transition-all flex items-center gap-1.5 cursor-pointer"
          aria-label="Scroll to top"
        >
          <span>Back to top</span>
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>
    </footer>
  );
}
