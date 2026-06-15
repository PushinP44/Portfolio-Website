"use client";

import { useEffect, useRef, useState } from "react";
import { portfolioData } from "@/data/portfolioData";
import { ChevronDownIcon, DownloadIcon } from "@/components/icons";

const RESUME_OPTIONS = [
  { label: "PDF", format: "pdf", href: portfolioData.resumeDownloads.pdf },
  { label: "Word", format: "docx", href: portfolioData.resumeDownloads.docx },
] as const;

/**
 * Prominent call-to-action button that lets visitors download the resume
 * in either PDF or Word format. Renders as a small split-button with a
 * dropdown on desktop, and stacked actions are reused inside the mobile menu.
 */
export default function ResumeDownload({
  className = "",
  onSelect,
}: {
  className?: string;
  onSelect?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="group inline-flex items-center gap-2 rounded-md border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm font-semibold text-emerald-300 transition-all duration-200 hover:border-emerald-400/60 hover:bg-emerald-400/20 hover:text-emerald-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/50"
      >
        <DownloadIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
        Resume
        <ChevronDownIcon
          className={`h-3.5 w-3.5 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 z-50 mt-2 w-44 origin-top-right overflow-hidden rounded-md border border-slate-700/80 bg-slate-900/95 shadow-lg shadow-black/40 backdrop-blur-sm"
        >
          {RESUME_OPTIONS.map((option) => (
            <a
              key={option.format}
              href={option.href}
              download
              role="menuitem"
              onClick={() => {
                setOpen(false);
                onSelect?.();
              }}
              className="flex items-center justify-between px-4 py-2.5 text-sm text-slate-300 transition-colors duration-150 hover:bg-emerald-400/10 hover:text-emerald-300"
            >
              <span>Download {option.label}</span>
              <span className="text-xs uppercase tracking-wider text-slate-500">
                .{option.format}
              </span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
