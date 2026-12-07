import React from "react";
import { cn } from "@/lib/utils";

export interface TabItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  badge?: React.ReactNode;
  disabled?: boolean;
}

export interface TabsProps {
  tabs: TabItem[];
  activeTab: string;
  onChange: (tabId: string) => void;
  className?: string;
  variant?: "pill" | "underline" | "editor";
}

export function Tabs({
  tabs,
  activeTab,
  onChange,
  className,
  variant = "pill",
}: TabsProps) {
  if (variant === "editor") {
    return (
      <div className={cn("flex items-center space-x-1 border-b border-slate-200 bg-slate-50 px-2 pt-1", className)}>
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              onClick={() => !tab.disabled && onChange(tab.id)}
              disabled={tab.disabled}
              className={cn(
                "flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-t-md transition-all cursor-pointer",
                isActive
                  ? "bg-white text-[#0284C7] border-t-2 border-[#0284C7] border-x border-slate-200 font-semibold shadow-2xs"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100",
                tab.disabled && "opacity-40 cursor-not-allowed"
              )}
            >
              {tab.icon}
              <span>{tab.label}</span>
              {tab.badge}
            </button>
          );
        })}
      </div>
    );
  }

  if (variant === "underline") {
    return (
      <div className={cn("flex items-center space-x-6 border-b border-slate-200", className)}>
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              onClick={() => !tab.disabled && onChange(tab.id)}
              disabled={tab.disabled}
              className={cn(
                "flex items-center gap-2 pb-3 text-sm font-medium transition-colors relative cursor-pointer",
                isActive
                  ? "text-[#0284C7] font-semibold"
                  : "text-slate-600 hover:text-slate-900",
                tab.disabled && "opacity-40 cursor-not-allowed"
              )}
            >
              {tab.icon}
              <span>{tab.label}</span>
              {tab.badge}
              {isActive && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0284C7] rounded-full" />
              )}
            </button>
          );
        })}
      </div>
    );
  }

  // default pill
  return (
    <div className={cn("inline-flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200", className)}>
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            onClick={() => !tab.disabled && onChange(tab.id)}
            disabled={tab.disabled}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-all cursor-pointer",
              isActive
                ? "bg-white text-slate-900 shadow-xs font-semibold border border-slate-200/80"
                : "text-slate-600 hover:text-slate-900 hover:bg-white/60",
              tab.disabled && "opacity-40 cursor-not-allowed"
            )}
          >
            {tab.icon}
            <span>{tab.label}</span>
            {tab.badge}
          </button>
        );
      })}
    </div>
  );
}
