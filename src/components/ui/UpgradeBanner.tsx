"use client";

import React from "react";
import { Sparkles, ArrowRight } from "lucide-react";
import { GithubIcon } from "@/components/ui/GithubIcon";
import { Button } from "./Button";
import { cn } from "@/lib/utils";

export interface UpgradeBannerProps {
  onUpgrade?: () => void;
  compact?: boolean;
  className?: string;
}

export function UpgradeBanner({
  compact = false,
  className,
}: UpgradeBannerProps) {
  if (compact) {
    return (
      <div
        className={cn(
          "p-3 rounded-lg bg-sky-50 border border-sky-200 flex items-center justify-between text-xs",
          className
        )}
      >
        <div className="flex items-center gap-2 text-slate-700">
          <Sparkles className="w-4 h-4 text-[#0284C7] shrink-0" />
          <span><strong>100% Free & Open Source:</strong> Unlimited runs, full DuckDB, Python & DAX engines unlocked.</span>
        </div>
        <a
          href="https://github.com/AkbarDev/dataquery"
          target="_blank"
          rel="noreferrer"
        >
          <Button
            size="xs"
            variant="outline"
            leftIcon={<GithubIcon className="w-3 h-3" />}
          >
            Star on GitHub
          </Button>
        </a>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "p-5 rounded-lg bg-white border border-slate-200 border-l-4 border-l-[#0284C7] shadow-2xs",
        className
      )}
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-sky-50 text-[#0284C7] border border-sky-200 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>100% Free &amp; Open Source</span>
          </div>
          <h3 className="text-base font-bold text-slate-900">
            All Features Unlocked For Everyone
          </h3>
          <p className="text-xs text-slate-600 max-w-md leading-relaxed">
            DataQuery is community-driven. Run unlimited queries with DuckDB, execute client-side Python scripts, use all DAX formulas, and export unbranded executive PDF reports with zero cost.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <a
            href="https://github.com/AkbarDev/dataquery"
            target="_blank"
            rel="noreferrer"
          >
            <Button
              variant="outline"
              size="md"
              leftIcon={<GithubIcon className="w-4 h-4" />}
            >
              Star on GitHub
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
}

