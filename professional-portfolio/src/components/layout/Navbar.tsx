"use client";

import { useState } from "react";
import Link from "next/link";
import { portfolioData } from "@/data/portfolioData";
import { MenuIcon, CloseIcon } from "@/components/icons";
import SocialLinks from "@/components/layout/SocialLinks";
import ResumeDownload from "@/components/layout/ResumeDownload";

const NAV_LINKS = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Career Pursuits", href: "#career-pursuits" },
] as const;

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/70 bg-slate-950/80 backdrop-blur-md supports-[backdrop-filter]:bg-slate-950/60">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand / name */}
        <Link
          href="/"
          className="group flex items-center gap-2 text-sm font-semibold tracking-tight text-slate-100 transition-colors duration-200 hover:text-emerald-300"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-md border border-slate-700 bg-slate-900 font-mono text-sm text-emerald-400 transition-colors duration-200 group-hover:border-emerald-400/60">
            NP
          </span>
          <span className="hidden sm:inline text-base">
            {portfolioData.name}
          </span>
        </Link>

        {/* Desktop nav links */}
        <div className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-sm font-medium text-slate-300 transition-colors duration-200 hover:text-emerald-300 after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-emerald-400 after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right cluster: socials + resume (desktop) */}
        <div className="hidden items-center gap-5 lg:flex">
          <SocialLinks />
          <span className="h-5 w-px bg-slate-700" aria-hidden="true" />
          <ResumeDownload />
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-700 text-slate-300 transition-colors duration-200 hover:border-emerald-400/60 hover:text-emerald-300 lg:hidden"
        >
          {menuOpen ? (
            <CloseIcon className="h-5 w-5" />
          ) : (
            <MenuIcon className="h-5 w-5" />
          )}
        </button>
      </nav>

      {/* Mobile menu panel */}
      <div
        className={`grid overflow-hidden border-t border-slate-800/70 bg-slate-950/95 transition-[grid-template-rows] duration-300 ease-in-out lg:hidden ${
          menuOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0">
          <div className="flex flex-col gap-1 px-4 py-4 sm:px-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-slate-200 transition-colors duration-200 hover:bg-slate-800/60 hover:text-emerald-300"
              >
                {link.label}
              </a>
            ))}

            <div className="mt-3 flex items-center justify-between border-t border-slate-800/70 pt-4">
              <SocialLinks className="px-3" />
              <ResumeDownload onSelect={() => setMenuOpen(false)} />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
