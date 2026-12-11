"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useAppStore } from "@/lib/store/useAppStore";
import { PLAYGROUND_TABS } from "@/lib/playgroundTabs";
import { Language } from "@/lib/types";
import {
  Terminal,
  LayoutDashboard,
  FileText,
  Boxes,
  Settings,
  Sparkles,
  CheckCircle2,
  Database,
  Layers,
  ArrowRight,
  User,
  UploadCloud,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Tooltip } from "@/components/ui/Tooltip";
import { UpgradeModal } from "@/components/playground/UpgradeModal";
import { DataHubModal } from "@/components/playground/DataHubModal";

export function AppNav() {
  return (
    <React.Suspense fallback={<header className="sticky top-0 z-40 w-full h-12 border-b border-slate-800 bg-slate-950/90" />}>
      <AppNavContent />
    </React.Suspense>
  );
}

function AppNavContent() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const {
    user,
    usage,
    currentDataset,
    saveStatus,
    activeLanguage,
    setActiveLanguage,
    setLastResult,
    setDataHubOpen,
    setDataHubTab,
    isUpgradeModalOpen,
    setUpgradeModalOpen,
  } = useAppStore();

  const isPlaygroundRoute = pathname.startsWith("/app/playground");
  const urlTab = searchParams.get("tab") as Language | null;
  const activeTabId: Language =
    urlTab && PLAYGROUND_TABS.some((t) => t.id === urlTab) ? urlTab : activeLanguage;
  const activeTabMeta = PLAYGROUND_TABS.find((t) => t.id === activeTabId) ?? PLAYGROUND_TABS[0];

  const navLinks = [
    { href: "/app/dashboards", label: "Dashboards", icon: <LayoutDashboard className="w-3.5 h-3.5 text-indigo-400" /> },
    { href: "/app/reports", label: "AI Reports", icon: <FileText className="w-3.5 h-3.5 text-purple-400" /> },
    { href: "/app/connectors", label: "Connectors", icon: <Boxes className="w-3.5 h-3.5 text-emerald-400" /> },
  ];

  const handleSelectPlaygroundTab = (tabId: Language) => {
    setActiveLanguage(tabId);
    setLastResult({
      status: "idle",
      language: tabId,
      columns: currentDataset.columns.map((c) => c.name),
      rows: currentDataset.data.slice(0, 50),
      stdout: `Switched to ${tabId.toUpperCase()} playground. Ready on '${currentDataset.name}'.`,
      executionTimeMs: 0,
      aiInsight: `Switched to ${tabId.toUpperCase()} playground. Output results reset for table '${currentDataset.name}'.`,
    });
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
        <div className="px-4 py-2 flex items-center justify-between">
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
            <button
              type="button"
              onClick={() => {
                setDataHubTab("schema");
                setDataHubOpen(true);
              }}
              className="text-xs font-semibold text-slate-800 hover:text-[#0284C7] truncate max-w-[190px] cursor-pointer transition-colors"
              title="Click to inspect Schema & Data View"
            >
              {currentDataset.name}
            </button>
            <button
              type="button"
              onClick={() => {
                setDataHubTab("import");
                setDataHubOpen(true);
              }}
              className="hidden md:inline-flex items-center gap-1 px-2 py-0.5 rounded bg-sky-50 hover:bg-sky-100 text-[#0284C7] border border-sky-200 text-[11px] font-semibold cursor-pointer transition-colors"
              title="Import CSV / Excel / JSON or switch loaded tables"
            >
              <UploadCloud className="w-3 h-3" />
              <span>Import</span>
            </button>
            <div className="flex items-center gap-1 text-[11px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-mono">
              <CheckCircle2 className="w-3 h-3" />
              <span>{saveStatus}</span>
            </div>
          </div>
        </div>

        {/* Center spacer */}
        <div className="hidden lg:flex flex-1" />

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

          {/* User Account Icon (clean icon, no avatar image) */}
          <div
            className="w-7 h-7 rounded-full bg-slate-100 border border-slate-300 flex items-center justify-center text-slate-600"
            title={user.name}
          >
            <User className="w-4 h-4" />
          </div>
        </div>
        </div>

        {/* Individual Playground Header Fields Bar + Dashboards / AI Reports / Connectors */}
        <div className="px-4 py-1.5 border-t border-slate-100 bg-slate-50/90 flex items-center justify-between gap-3 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1 pr-2 border-r border-slate-200">
              <Layers className="w-3 h-3 text-[#0284C7]" />
              <span>Playgrounds</span>
            </span>
            {PLAYGROUND_TABS.map((tab, idx) => {
              const isActive = isPlaygroundRoute && activeTabId === tab.id;
              return (
                <React.Fragment key={tab.id}>
                  <Link
                    href={tab.href}
                    onClick={() => handleSelectPlaygroundTab(tab.id)}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-all shrink-0 ${
                      isActive
                        ? "bg-white text-[#0284C7] font-semibold shadow-2xs border border-sky-200"
                        : "text-slate-600 hover:text-slate-900 hover:bg-white/80 border border-transparent"
                    }`}
                    title={`${tab.label} — ${tab.stageRole}`}
                  >
                    <span className={`w-2 h-2 rounded-full ${tab.dotColor}`} />
                    <span>{tab.label}</span>
                  </Link>
                  {idx < PLAYGROUND_TABS.length - 1 && (
                    <ArrowRight className="w-2.5 h-2.5 text-slate-300 shrink-0 hidden xl:inline" />
                  )}
                </React.Fragment>
              );
            })}

            {/* Dashboards, AI Reports, Connectors next to Power BI (DAX) */}
            <div className="flex items-center gap-1 pl-2 ml-1 border-l border-slate-200 shrink-0">
              {navLinks.map((link) => {
                const isActive =
                  pathname === link.href || (link.href !== "/app" && pathname.startsWith(link.href));
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-all shrink-0 ${
                      isActive
                        ? "bg-white text-[#0284C7] font-semibold shadow-2xs border border-sky-200"
                        : "text-slate-600 hover:text-slate-900 hover:bg-white/80 border border-transparent"
                    }`}
                  >
                    {link.icon}
                    <span>{link.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
          {isPlaygroundRoute && (
            <div className="hidden xl:flex items-center gap-1.5 text-[10px] font-mono text-slate-500 shrink-0">
              <span className="px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700">
                Stage: {activeTabMeta.stageRole}
              </span>
            </div>
          )}
        </div>
      </header>

      {/* Upgrade Modal */}
      <UpgradeModal
        isOpen={isUpgradeModalOpen}
        onClose={() => setUpgradeModalOpen(false)}
      />

      {/* Unified Data Hub Modal (Import, Schema & Data View) */}
      <DataHubModal />
    </>
  );
}
