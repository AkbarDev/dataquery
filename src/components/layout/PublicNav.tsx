"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, Terminal, ArrowRight, Menu, X, Layers, LayoutDashboard, FileText, Boxes } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PLAYGROUND_TABS } from "@/lib/playgroundTabs";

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

      {/* Individual Playground Header Fields Bar */}
      <div className="hidden lg:block border-t border-slate-100 bg-slate-50/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-9 flex items-center justify-between gap-2 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1 pr-1.5 border-r border-slate-200">
              <Layers className="w-3 h-3 text-[#0284C7]" />
              <span>Playgrounds</span>
            </span>
            {PLAYGROUND_TABS.map((tab) => (
              <Link
                key={tab.id}
                href={tab.href}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium text-slate-700 hover:text-[#0284C7] hover:bg-white border border-transparent hover:border-slate-200 transition-all shrink-0"
                title={`${tab.label} — ${tab.stageRole}`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${tab.dotColor}`} />
                <span>{tab.label}</span>
              </Link>
            ))}

            {/* Dashboards, AI Reports & Connectors next to Power BI (DAX) */}
            <div className="flex items-center gap-1 pl-2 ml-1 border-l border-slate-200 shrink-0">
              <Link
                href="/app/dashboards"
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium text-slate-700 hover:text-[#0284C7] hover:bg-white border border-transparent hover:border-slate-200 transition-all shrink-0"
              >
                <LayoutDashboard className="w-3 h-3 text-indigo-500" />
                <span>Dashboards</span>
              </Link>
              <Link
                href="/app/reports"
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium text-slate-700 hover:text-[#0284C7] hover:bg-white border border-transparent hover:border-slate-200 transition-all shrink-0"
              >
                <FileText className="w-3 h-3 text-purple-500" />
                <span>AI Reports</span>
              </Link>
              <Link
                href="/app/connectors"
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium text-slate-700 hover:text-[#0284C7] hover:bg-white border border-transparent hover:border-slate-200 transition-all shrink-0"
              >
                <Boxes className="w-3 h-3 text-emerald-500" />
                <span>Connectors</span>
              </Link>
            </div>
          </div>
          <span className="text-[10px] font-mono text-slate-400 shrink-0 hidden xl:inline">
            Integrated Workflow Stack
          </span>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-slate-200 bg-white p-4 space-y-2.5">
          <div className="pb-2 border-b border-slate-100">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
              Playgrounds
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {PLAYGROUND_TABS.map((tab) => (
                <Link
                  key={tab.id}
                  href={tab.href}
                  className="flex items-center gap-1.5 text-xs py-1.5 px-2 rounded bg-slate-50 text-slate-700 hover:text-[#0284C7] font-medium border border-slate-200"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${tab.dotColor}`} />
                  <span className="truncate">{tab.label}</span>
                </Link>
              ))}
            </div>
          </div>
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
