"use client";
import { useState } from "react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About me", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Blogs", href: "#blogs" },
 
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full top-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-cyan-500/10">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24"> 
          {/* ✅ Navbar height increased */}

          {/* ✅ Logo */}
          <a href="/" className="text-3xl font-boldrelative group">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500">
              Vihanga Senavirathna
            </span>
            <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gradient-to-r from-cyan-400 to-blue-500 group-hover:w-full transition-all duration-300"></span>
          </a>

          {/* ✅ Desktop Menu */}
          <div className="hidden md:flex space-x-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-4 py-2 text-lg text-slate-300 hover:text-cyan-400 transition-colors duration-200 font-medium relative group"
              >
                <span className="relative z-10">{link.name}</span>
                <span className="absolute inset-0 bg-cyan-500/10 rounded-lg scale-0 group-hover:scale-100 transition-transform duration-200"></span>
              </a>
            ))}
          </div>

          {/* ✅ Desktop CTA */}
          <div className="hidden md:block">
            <a
              href="#contact"
              className="px-6 py-3 text-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 font-medium"
            >
              Contact Me
            </a>
          </div>

          {/* ✅ Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-3 rounded-lg text-slate-300 hover:text-cyan-400 hover:bg-cyan-500/10 transition-colors duration-200 focus:outline-none"
          >
            {isOpen ? (
              <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* ✅ Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-950/95 backdrop-blur-xl border-t border-cyan-500/10 animate-fade-in">
          <div className="px-4 pt-2 pb-4 space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block px-4 py-3 rounded-lg text-lg text-slate-300 hover:text-cyan-400 hover:bg-cyan-500/10 font-medium transition-colors duration-200"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}

            <a
              href="#contact"
              className="block px-4 py-3 mt-2 text-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg text-center hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300"
              onClick={() => setIsOpen(false)}
            >
              Contact Me
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
