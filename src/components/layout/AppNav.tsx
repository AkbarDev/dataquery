"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAppStore } from "@/lib/store/useAppStore";
import { PLAN_CONFIGS } from "@/lib/plans";
import {
  Terminal,
  Play,
  LayoutDashboard,
  FileText,
  Boxes,
  Settings,
  Sparkles,
  CheckCircle2,
  Lock,
  ArrowUpRight,
  Database,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Tooltip } from "@/components/ui/Tooltip";
import { UpgradeModal } from "@/components/playground/UpgradeModal";

export function AppNav() {
  return (
    <React.Suspense fallback={<header className="sticky top-0 z-40 w-full h-12 border-b border-slate-800 bg-slate-950/90" />}>
      <AppNavContent />
    </React.Suspense>
  );
}

function AppNavContent() {
  const pathname = usePathname();
  const { user, usage, currentDataset, saveStatus, isUpgradeModalOpen, setUpgradeModalOpen } =
    useAppStore();

  const isPro = user.plan === "pro";
  const planConfig = PLAN_CONFIGS[user.plan];

  const navLinks = [
    { href: "/app/playground", label: "Playground", icon: <Play className="w-3.5 h-3.5 text-sky-400" /> },
    { href: "/app/dashboards", label: "Dashboards", icon: <LayoutDashboard className="w-3.5 h-3.5 text-indigo-400" /> },
    { href: "/app/reports", label: "AI Reports", icon: <FileText className="w-3.5 h-3.5 text-purple-400" /> },
    { href: "/app/connectors", label: "Connectors", icon: <Boxes className="w-3.5 h-3.5 text-emerald-400" /> },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white px-4 py-2 flex items-center justify-between shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
        {/* Left: Brand + Active Project breadcrumb */}
        <div className="flex items-center space-x-3.5">
          <Link href="/app" className="flex items-center gap-2 group">
            <div className="w-7 h-7 rounded-md bg-[#0078D4] flex items-center justify-center text-white shadow-2xs group-hover:bg-[#106EBE] transition-colors">
              <Terminal className="w-4 h-4 stroke-[2.5]" />
            </div>
            <span className="font-bold text-sm tracking-tight text-slate-900 hidden sm:inline">
              DataQuery<span className="text-[#0284C7]">.in</span>
            </span>
          </Link>

          <span className="text-slate-300 hidden sm:inline">/</span>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-800 truncate max-w-[200px]">
              {currentDataset.name}
            </span>
            <div className="flex items-center gap-1 text-[11px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-mono">
              <CheckCircle2 className="w-3 h-3" />
              <span>{saveStatus}</span>
            </div>
          </div>
        </div>

        {/* Center: App Navigation Tabs */}
        <nav className="hidden lg:flex items-center space-x-1 bg-slate-100 p-1 rounded-md border border-slate-200">
          {navLinks.map((link) => {
            const isActive = pathname === link.href || (link.href !== "/app" && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs font-medium transition-colors ${
                  isActive
                    ? "bg-white text-[#0284C7] shadow-2xs font-semibold border border-slate-200/80"
                    : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
                }`}
              >
                {link.icon}
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right: Usage Meter + Open Source Badge + Settings */}
        <div className="flex items-center space-x-2.5">
          {/* Usage Meter */}
          <Tooltip content={`${usage.runsToday} local analytical operations executed in browser sandbox`}>
            <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200 text-xs text-slate-700">
              <Database className="w-3.5 h-3.5 text-[#0284C7]" />
              <span className="font-mono text-[11px]">
                {usage.runsToday} queries · Local WASM
              </span>
            </div>
          </Tooltip>

          {/* Open Source Community Badge */}
          <button
            onClick={() => setUpgradeModalOpen(true)}
            className="cursor-pointer"
            title="Open Source Community Edition - All features unlocked"
          >
            <Badge variant="pro" size="md">
              <Sparkles className="w-3 h-3 text-[#0284C7]" />
              <span>Open Source</span>
            </Badge>
          </button>

          <Link href="/app/settings" title="Settings">
            <button className="p-1.5 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer">
              <Settings className="w-4 h-4" />
            </button>
          </Link>

          {/* User Avatar */}
          <div className="w-7 h-7 rounded-full bg-slate-100 border border-slate-300 flex items-center justify-center overflow-hidden">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </header>

      {/* Upgrade Modal */}
      <UpgradeModal
        isOpen={isUpgradeModalOpen}
        onClose={() => setUpgradeModalOpen(false)}
      />
    </>
  );
}
