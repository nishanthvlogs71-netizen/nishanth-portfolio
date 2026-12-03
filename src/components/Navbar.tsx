
"use client";

import Link from "next/link";
import { Menu, X, Code2 } from "lucide-react";
import { useState } from "react";

const links = [
  { name: "Home", href: "#home" },
  { name: "Skills", href: "#skills" },
  { name: "Education", href: "#education" },
  { name: "Projects", href: "#projects" },
  { name: "Certificates", href: "#certifications" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        <Link href="#home" className="flex items-center gap-2">
          <Code2 className="text-cyan-400" size={27} />

          <span className="text-2xl font-extrabold tracking-wide text-white">
            NISHANTH<span className="text-cyan-400">.</span>
          </span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-slate-300 transition duration-300 hover:text-cyan-400"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden rounded-lg bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300 md:block"
        >
          Let's Connect
        </a>

        <button
          onClick={() => setOpen(!open)}
          className="text-white md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={27} /> : <Menu size={27} />}
        </button>

      </div>

      {open && (
        <div className="flex flex-col gap-5 border-t border-white/10 bg-slate-950 px-6 py-6 md:hidden">

          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-slate-300 hover:text-cyan-400"
            >
              {link.name}
            </Link>
          ))}

        </div>
      )}

    </nav>
  );
}
