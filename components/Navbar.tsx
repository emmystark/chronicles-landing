"use client";
import { useState } from "react";
import { Menu, X, PenSquare } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-purple-600 flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-white" stroke="currentColor" strokeWidth={2}>
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>
          <div>
            <span className="font-display font-bold text-white text-sm leading-none">GenLayer</span>
            <br />
            <span className="text-purple-400 text-xs font-display">Chronicles</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {["Home","Gallery","About","Community"].map((item) => (
            <a key={item} href="#" className="text-sm text-slate-400 hover:text-white transition-colors font-body">
              {item}
            </a>
          ))}
        </div>

        <a href="#" className="hidden md:flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-display font-medium px-4 py-2 rounded-lg transition-colors">
          <PenSquare size={15} /> Post Memory
        </a>

        <button className="md:hidden text-white" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden glass border-t border-white/5 px-4 py-4 flex flex-col gap-4">
          {["Home","Gallery","About","Community"].map((item) => (
            <a key={item} href="#" className="text-slate-300 text-sm font-body" onClick={() => setOpen(false)}>{item}</a>
          ))}
          <a href="#" className="flex items-center gap-2 bg-purple-600 text-white text-sm font-display font-medium px-4 py-2 rounded-lg w-fit">
            <PenSquare size={15} /> Post Memory
          </a>
        </div>
      )}
    </nav>
  );
}