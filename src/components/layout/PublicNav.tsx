"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, Terminal, Play, ArrowRight, Menu, X, Shield, Layers, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function PublicNav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-md bg-[#0078D4] flex items-center justify-center shadow-xs group-hover:bg-[#106EBE] transition-colors">
            <Terminal className="w-4 h-4 text-white stroke-[2.5]" />
          </div>
          <div className="flex items-center gap-1.5">
            <span className="font-bold text-base tracking-tight text-slate-900 group-hover:text-[#0284C7] transition-colors">
              DataQuery<span className="text-[#0284C7]">.in</span>
            </span>
            <span className="text-[10px] px-1.5 py-0.2 rounded bg-sky-50 text-[#0284C7] border border-sky-200 font-mono font-semibold">
              AI
            </span>
          </div>
        </Link>

        {/* Center Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-5 text-xs font-medium text-slate-600">
          <Link
            href="/app/playground"
            className="hover:text-[#0284C7] transition-colors flex items-center gap-1.5 text-slate-900 font-semibold"
          >
            <Play className="w-3.5 h-3.5 text-[#0284C7]" />
            <span>Data Studio</span>
          </Link>
          <Link
            href="/ecosystem"
            className="hover:text-[#0284C7] transition-colors"
          >
            Career Matrix
          </Link>
          <Link
            href="/ecosystem?view=tools"
            className="hover:text-[#0284C7] transition-colors"
          >
            Essential Tools (55)
          </Link>
          <Link
            href="/connectors"
            className="hover:text-[#0284C7] transition-colors"
          >
            Data Sources
          </Link>
          <Link
            href="/library"
            className="hover:text-[#0284C7] transition-colors"
          >
            Formula Library
          </Link>
          <Link
            href="/pricing"
            className="hover:text-[#0284C7] transition-colors"
          >
            Open Source
          </Link>
          <Link
            href="/security"
            className="hover:text-[#0284C7] transition-colors"
          >
            Security
          </Link>
        </nav>

        {/* Right Action CTA */}
        <div className="hidden lg:flex items-center space-x-2.5">
          <Link href="/app/playground">
            <Button
              variant="glow"
              size="sm"
              leftIcon={<Sparkles className="w-3.5 h-3.5 text-amber-300" />}
              rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
            >
              Try with sample data
            </Button>
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-slate-600 hover:text-slate-900"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-slate-200 bg-white p-4 space-y-2.5">
          <Link
            href="/app/playground"
            className="block text-sm py-1.5 text-[#0284C7] font-semibold"
            onClick={() => setMobileMenuOpen(false)}
          >
            Data Studio (Playground)
          </Link>
          <Link
            href="/ecosystem"
            className="block text-sm py-1.5 text-slate-600 hover:text-slate-900"
            onClick={() => setMobileMenuOpen(false)}
          >
            Career Matrix
          </Link>
          <Link
            href="/ecosystem?view=tools"
            className="block text-sm py-1.5 text-slate-600 hover:text-slate-900"
            onClick={() => setMobileMenuOpen(false)}
          >
            Essential Tools (55)
          </Link>
          <Link
            href="/connectors"
            className="block text-sm py-1.5 text-slate-600 hover:text-slate-900"
            onClick={() => setMobileMenuOpen(false)}
          >
            Data Sources
          </Link>
          <Link
            href="/library"
            className="block text-sm py-1.5 text-slate-600 hover:text-slate-900"
            onClick={() => setMobileMenuOpen(false)}
          >
            Formula Library
          </Link>
          <Link
            href="/pricing"
            className="block text-sm py-1.5 text-slate-600 hover:text-slate-900"
            onClick={() => setMobileMenuOpen(false)}
          >
            Open Source
          </Link>
          <Link
            href="/security"
            className="block text-sm py-1.5 text-slate-600 hover:text-slate-900"
            onClick={() => setMobileMenuOpen(false)}
          >
            Security
          </Link>
          <div className="pt-3 border-t border-slate-200 flex flex-col gap-2">
            <Link href="/app/playground" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="glow" size="sm" className="w-full">
                Try with sample data
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
