"use client";

import React from "react";
import Link from "next/link";
import { RelayLogo } from "./RelayLogo";

export function PublicFooter() {
  return (
    <footer className="border-t border-[#E4E8E7] dark:border-[#1E3048] bg-white dark:bg-[#060D17] text-[#0B1930] dark:text-[#F8FAFC] transition-colors">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        {/* Brand & Mission Column */}
        <div className="lg:col-span-2 space-y-4">
          <RelayLogo size="md" />
          <p className="text-xs text-[#5B6B82] dark:text-[#94A3B8] max-w-sm leading-relaxed">
            Relay by Tech Sangi is an autonomous voice operations platform. We handle inbound call overflow, customer recall campaigns, and multi-location scheduling with sub-second latency and verified calendar &amp; CRM sync.
          </p>

          <div className="pt-1">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#1B9A9C]/10 border border-[#1B9A9C]/20 text-[#1B9A9C] dark:text-[#2EC4C0] text-[11px] font-mono font-semibold uppercase tracking-wider">
              Coming Soon
            </span>
          </div>
        </div>

        {/* Solutions Column */}
        <div className="space-y-3">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#5B6B82] dark:text-[#94A3B8]">
            Solutions
          </span>
          <ul className="space-y-2 text-xs text-[#5B6B82] dark:text-[#94A3B8]">
            <li><Link href="/solutions" className="hover:text-[#0B1930] dark:hover:text-white transition-colors">Healthcare &amp; Dental Clinics</Link></li>
            <li><Link href="/solutions" className="hover:text-[#0B1930] dark:hover:text-white transition-colors">Automotive &amp; Fleet Service</Link></li>
            <li><Link href="/solutions" className="hover:text-[#0B1930] dark:hover:text-white transition-colors">Legal &amp; Corporate Advisory</Link></li>
            <li><Link href="/solutions" className="hover:text-[#0B1930] dark:hover:text-white transition-colors">Emergency Triage Protocol</Link></li>
            <li><Link href="/how-it-works" className="hover:text-[#0B1930] dark:hover:text-white transition-colors">7-Stage Voice Architecture</Link></li>
          </ul>
        </div>

        {/* Security & Platform Column */}
        <div className="space-y-3">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#5B6B82] dark:text-[#94A3B8]">
            Security &amp; Trust
          </span>
          <ul className="space-y-2 text-xs text-[#5B6B82] dark:text-[#94A3B8]">
            <li><Link href="/security" className="hover:text-[#0B1930] dark:hover:text-white transition-colors">Calendar Free/Busy Masking</Link></li>
            <li><Link href="/security" className="hover:text-[#0B1930] dark:hover:text-white transition-colors">Caller Phone Verification</Link></li>
            <li><Link href="/security" className="hover:text-[#0B1930] dark:hover:text-white transition-colors">AES-256 Token Encryption</Link></li>
            <li><Link href="/security" className="hover:text-[#0B1930] dark:hover:text-white transition-colors">HIPAA-Ready Architecture</Link></li>
          </ul>
        </div>

        {/* Developer & Resources Column */}
        <div className="space-y-3">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#5B6B82] dark:text-[#94A3B8]">
            Resources
          </span>
          <ul className="space-y-2 text-xs text-[#5B6B82] dark:text-[#94A3B8]">
            <li><Link href="/docs" className="hover:text-[#0B1930] dark:hover:text-white transition-colors">API Reference</Link></li>
            <li><Link href="/how-it-works" className="hover:text-[#0B1930] dark:hover:text-white transition-colors">System Architecture</Link></li>
            <li><Link href="/about" className="hover:text-[#0B1930] dark:hover:text-white transition-colors">About Relay</Link></li>
          </ul>
        </div>
      </div>

      {/* Bottom Brand & Copyright Bar */}
      <div className="border-t border-[#E4E8E7] dark:border-[#1E3048] py-6 px-6 sm:px-10 lg:px-16 text-xs text-[#5B6B82] dark:text-[#94A3B8]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-medium text-[#0B1930] dark:text-[#F8FAFC]">
            &copy; {new Date().getFullYear()} Relay by Tech Sangi. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/security" className="hover:text-[#0B1930] dark:hover:text-white transition-colors">Privacy</Link>
            <Link href="/security" className="hover:text-[#0B1930] dark:hover:text-white transition-colors">Security</Link>
            <Link href="/docs" className="hover:text-[#0B1930] dark:hover:text-white transition-colors">API Docs</Link>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-4 pt-4 border-t border-[#E4E8E7]/60 dark:border-[#1E3048]/60 text-center">
          <p className="text-[11px] text-[#5B6B82] dark:text-[#94A3B8]">
            Built with love by <span className="font-semibold text-[#0B1930] dark:text-[#F8FAFC]">Tech Sangi</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
