"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const links = [
  { num: "01.", href: "#about", label: "about" },
  { num: "02.", href: "#experience", label: "experience" },
  { num: "03.", href: "#work", label: "work" },
  { num: "04.", href: "#skills", label: "skills" },
  { num: "05.", href: "#contact", label: "contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 py-4 backdrop-blur-xl bg-bg/60 transition-colors ${scrolled ? "border-b border-border" : "border-b border-transparent"}`}>
      <div className="max-w-[1100px] mx-auto px-5 md:px-8 flex justify-between items-center">
        <a href="#" className="font-mono font-semibold text-[15px] flex items-center gap-2 text-text">
          <span className="w-2 h-2 rounded-full bg-accent shadow-[0_0_12px_rgb(var(--accent))] animate-pulse-dot" />
          avishi.dev
        </a>
        <div className="hidden md:flex gap-8 items-center">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-text-dim hover:text-text text-sm font-medium transition-colors">
              <span className="font-mono text-accent text-xs mr-1.5">{l.num}</span>{l.label}
            </a>
          ))}
          <ThemeToggle />
        </div>
        <div className="md:hidden flex items-center gap-3">
          <ThemeToggle />
          <button className="text-text" aria-label="menu" onClick={() => setOpen(!open)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden absolute top-full right-5 mt-2 bg-bg-2 border border-border rounded-lg p-6 flex flex-col gap-4 min-w-[200px]">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-text-dim hover:text-text text-sm font-medium">
              <span className="font-mono text-accent text-xs mr-1.5">{l.num}</span>{l.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
