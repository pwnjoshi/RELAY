"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { RelayLogo } from "./RelayLogo";
import { Icons } from "./Icons";
import { ThemeToggle } from "./ThemeToggle";

interface PublicHeaderProps {
  onOpenTriggerModal?: () => void;
}

export function PublicHeader({}: PublicHeaderProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  /* Authentication session check commented out for Coming Soon pre-launch
  const [isUserAuthenticated, setIsUserAuthenticated] = useState(false);
  useEffect(() => {
    fetch("/api/auth/session")
      .then((r) => r.json())
      .then((d) => {
        if (d.ok && d.authenticated && d.user) {
          setIsUserAuthenticated(true);
        } else {
          setIsUserAuthenticated(false);
        }
      })
      .catch(() => setIsUserAuthenticated(false));
  }, []);
  */

  const navLinks = [
    { href: "/", label: "Overview" },
    { href: "/solutions", label: "Solutions" },
    { href: "/how-it-works", label: "Architecture" },
    { href: "/security", label: "Security & Privacy" },
    { href: "/pricing", label: "Pricing" },
    { href: "/docs", label: "Docs" },
  ];

  return (
    <header className="border-b border-[#E4E8E7] dark:border-[#1E3048] bg-white/90 dark:bg-[#081220]/90 backdrop-blur-md sticky top-0 z-50 px-6 sm:px-10 lg:px-16 py-3 transition-colors">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-6">
        {/* Brand */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <RelayLogo size="md" />
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 p-1 rounded-xl bg-[#F3F5F4] dark:bg-[#0E1B2E] border border-[#E4E8E7] dark:border-[#1E3048]">
          {navLinks.map((link) => {
            const isActive = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors select-none ${
                  isActive
                    ? "bg-white dark:bg-[#13243C] text-[#0B1930] dark:text-[#F8FAFC] shadow-xs font-semibold"
                    : "text-[#5B6B82] dark:text-[#94A3B8] hover:text-[#0B1930] dark:hover:text-[#F8FAFC]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <ThemeToggle />

          {/* Test Call & Sign In buttons disabled for Coming Soon pre-launch */}
          <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#0B1930] dark:bg-[#2EC4C0] dark:text-[#081220] text-white font-semibold text-xs shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2EC4C0] dark:bg-[#081220] animate-pulse" />
            <span>Coming Soon</span>
          </span>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-[#5B6B82] hover:text-[#0B1930] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] border border-[#E4E8E7] dark:border-[#1E3048]"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <Icons.Close className="w-4 h-4" /> : <Icons.Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden pt-3 pb-2 border-t border-[#E4E8E7] dark:border-[#1E3048] mt-3 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-xs font-medium text-[#5B6B82] dark:text-[#94A3B8] hover:bg-[#F3F5F4] dark:hover:bg-[#0E1B2E] hover:text-[#0B1930] dark:hover:text-[#F8FAFC]"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
