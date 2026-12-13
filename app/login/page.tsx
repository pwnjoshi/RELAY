"use client";

import React from "react";
import Link from "next/link";
import { RelayLogo } from "@/components/RelayLogo";

/*
 * Login Authentication & Demo Account Sign-In temporarily commented out for Coming Soon pre-launch.
 * Original login & registration flow is preserved in git history and /api/auth/*.
 */

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-[#FAFAF8] dark:bg-[#081220] flex items-center justify-center p-4 sm:p-6 selection:bg-[#1B9A9C]/20">
      <div className="w-full max-w-md bg-white dark:bg-[#0E1B2E] border border-[#E4E8E7] dark:border-[#1E3048] rounded-2xl p-8 shadow-sm text-center space-y-5">
        <div className="flex justify-center">
          <RelayLogo size="lg" />
        </div>

        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1B9A9C]/10 border border-[#1B9A9C]/20 text-[#1B9A9C] dark:text-[#2EC4C0] text-[11px] font-mono font-semibold uppercase tracking-wider">
          <span className="w-1.5 h-1.5 rounded-full bg-[#1B9A9C] dark:bg-[#2EC4C0] animate-pulse" />
          Coming Soon
        </span>

        <div className="space-y-2">
          <h1 className="text-2xl font-heading font-extrabold tracking-tight text-[#0B1930] dark:text-[#F8FAFC]">
            Console Access Coming Soon
          </h1>
          <p className="text-xs sm:text-sm text-[#5B6B82] dark:text-[#94A3B8] leading-relaxed">
            Authentication and workspace console access are currently paused while we prepare Relay for launch.
          </p>
        </div>

        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#0B1930] dark:bg-[#2EC4C0] dark:text-[#081220] hover:bg-[#15294A] text-white font-semibold text-xs transition-colors"
          >
            &larr; Return to Overview
          </Link>
        </div>
      </div>
    </div>
  );
}
