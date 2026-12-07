import React from "react";
import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

export interface KPICardProps {
  title: string;
  value: string | number;
  change?: number; // e.g. +14.2% or -3.1%
  changePeriod?: string; // e.g. "vs last month"
  icon?: React.ReactNode;
  subtitle?: string;
  className?: string;
}

export function KPICard({
  title,
  value,
  change,
  changePeriod = "vs previous period",
  icon,
  subtitle,
  className,
}: KPICardProps) {
  const isPositive = change !== undefined && change > 0;
  const isNegative = change !== undefined && change < 0;

  return (
    <div
      className={cn(
        "p-5 bg-white border border-slate-200 border-t-2 border-t-[#0284C7] rounded-lg shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:border-slate-300 transition-all duration-150 flex flex-col justify-between",
        className
      )}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">{title}</span>
        {icon && (
          <div className="p-2 rounded-md bg-sky-50 text-[#0284C7] border border-sky-100">
            {icon}
          </div>
        )}
      </div>

      <div className="my-2">
        <div className="text-2xl font-bold tracking-tight text-slate-900">
          {value}
        </div>
        {subtitle && (
          <div className="text-[11px] text-slate-500 mt-0.5">{subtitle}</div>
        )}
      </div>

      {change !== undefined && (
        <div className="flex items-center gap-1.5 pt-2.5 border-t border-slate-100 text-xs">
          <span
            className={cn(
              "inline-flex items-center gap-0.5 font-semibold text-xs px-1.5 py-0.5 rounded",
              isPositive && "bg-emerald-50 text-emerald-700",
              isNegative && "bg-red-50 text-red-700",
              !isPositive && !isNegative && "bg-slate-100 text-slate-600"
            )}
          >
            {isPositive && <TrendingUp className="w-3 h-3" />}
            {isNegative && <TrendingDown className="w-3 h-3" />}
            {!isPositive && !isNegative && <Minus className="w-3 h-3" />}
            {Math.abs(change)}%
          </span>
          <span className="text-slate-500 text-[11px] truncate">
            {changePeriod}
          </span>
        </div>
      )}
    </div>
  );
}
