import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { portfolio } from '../data/portfolio';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'CTF', href: '#ctf' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 px-4 sm:px-6 pt-4">
      <nav className="max-w-6xl mx-auto liquid-glass-nav rounded-2xl px-4 sm:px-5 py-3 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-electric/25 to-cyanaccent/15 border border-cyanaccent/35 flex items-center justify-center">
            <span className="font-display font-bold text-sm bg-gradient-to-r from-white to-cyanaccent bg-clip-text text-transparent">
              {portfolio.personal.monogram}
            </span>
          </div>
          <div className="leading-tight">
            <div className="font-display font-semibold text-sm text-offwhite">{portfolio.personal.name}</div>
            <div className="text-[10px] text-muted tracking-wider uppercase">Cybersecurity • CSE</div>
          </div>
        </a>

        <div className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-muted hover:text-white hover:bg-white/5 transition"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-electric/15 hover:bg-electric/25 border border-electric/35 text-xs font-medium text-cyanaccent transition"
          >
            <span>Let&apos;s Connect</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white/5 border border-white/10 text-offwhite"
            aria-label="Toggle Menu"
          >
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="max-w-6xl mx-auto mt-2 liquid-glass rounded-2xl p-3 space-y-1 lg:hidden">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block px-3.5 py-2.5 rounded-xl text-sm font-medium text-muted hover:text-white hover:bg-white/5"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
