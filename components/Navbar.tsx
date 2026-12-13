"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";

const programSubLinks = [
  { name: "All Programs", href: "/programs" },
  { name: "Activity", href: "/programs#activity" },
  { name: "Workshop", href: "/programs#workshop" },
  { name: "Campaign", href: "/programs#campaign" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [programsOpen, setProgramsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const closeMenu = () => {
    setOpen(false);
    setProgramsOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[9999] transition-all duration-300 ${
          open
            ? "bg-emerald-950 py-5 text-white"
            : scrolled
            ? "pt-3 px-4 text-white"
            : "bg-transparent py-5 text-white"
        }`}
      >
        <div
          className={`mx-auto flex items-center justify-between transition-all duration-300 ${
            scrolled && !open
              ? "max-w-5xl px-6 py-3 rounded-full bg-emerald-950/80 backdrop-blur-md border border-emerald-500/30 shadow-lg shadow-emerald-950/60"
              : "max-w-6xl px-6"
          }`}
        >
          <Link
            href="/"
            onClick={closeMenu}
            className="text-lg sm:text-xl font-bold tracking-wider"
          >
            WELLNESS COMMUNITY
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <Link href="/" className="hover:text-emerald-400 transition">
              Home
            </Link>
            <Link href="/about" className="hover:text-emerald-400 transition">
              About Us
            </Link>
            <Link href="/departments" className="hover:text-emerald-400 transition">
              Departments
            </Link>
            <Link href="/programs" className="hover:text-emerald-400 transition">
              Programs
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="md:hidden relative z-[9999] p-3 -mr-3 touch-manipulation cursor-pointer"
            aria-label={open ? "Close Menu" : "Open Menu"}
            aria-expanded={open}
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </header>

      <div
        onClick={closeMenu}
        className={`fixed inset-0 z-[9997] bg-black/50 transition-opacity duration-300 md:hidden ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      <aside
        className={`fixed top-0 right-0 z-[9998] h-full w-[90%] max-w-sm bg-emerald-950 text-white pt-24 px-7 shadow-2xl transform transition-transform duration-300 ease-in-out md:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <nav className="flex flex-col text-sm font-semibold tracking-wider">
          <Link
            href="/"
            onClick={closeMenu}
            className="py-4 border-b border-white/15 hover:text-emerald-300 transition"
          >
            HOME
          </Link>

          <Link
            href="/about"
            onClick={closeMenu}
            className="py-4 border-b border-white/15 hover:text-emerald-300 transition"
          >
            ABOUT US
          </Link>

          <Link
            href="/departments"
            onClick={closeMenu}
            className="py-4 border-b border-white/15 hover:text-emerald-300 transition"
          >
            DEPARTMENTS
          </Link>

          <div className="border-b border-white/15">
            <button
              type="button"
              onClick={() => setProgramsOpen((prev) => !prev)}
              className="w-full py-4 flex items-center justify-between text-left hover:text-emerald-300 transition cursor-pointer"
            >
              <span>PROGRAMS</span>
              <ChevronDown
                size={18}
                className={`transition-transform duration-200 ${
                  programsOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              className={`overflow-hidden transition-all duration-300 ${
                programsOpen ? "max-h-60 pb-3" : "max-h-0"
              }`}
            >
              <div className="flex flex-col pl-4 gap-1 font-normal tracking-normal text-white/85">
                {programSubLinks.map((sub) => (
                  <Link
                    key={sub.name}
                    href={sub.href}
                    onClick={closeMenu}
                    className="py-2.5 hover:text-emerald-300 transition"
                  >
                    {sub.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </nav>
      </aside>
    </>
  );
}