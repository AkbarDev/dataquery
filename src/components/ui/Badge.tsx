import React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?:
    | "default"
    | "secondary"
    | "outline"
    | "success"
    | "warning"
    | "danger"
    | "info"
    | "python"
    | "sql"
    | "dax"
    | "statistics"
    | "pyspark"
    | "hadoop"
    | "ml"
    | "pro";
  size?: "sm" | "md";
}

export function Badge({
  className,
  variant = "default",
  size = "md",
  children,
  ...props
}: BadgeProps) {
  const baseStyles =
    "inline-flex items-center font-medium rounded-full select-none";

  const sizeStyles = {
    sm: "text-[10px] px-2 py-0.5 gap-1",
    md: "text-xs px-2.5 py-0.5 gap-1.5",
  };

  const variantStyles = {
    default: "bg-slate-100 text-slate-700 border border-slate-200",
    secondary: "bg-slate-100 text-slate-600 border border-slate-200/60",
    outline: "bg-white text-slate-700 border border-slate-300",
    success:
      "bg-emerald-50 text-emerald-700 border border-emerald-200",
    warning:
      "bg-amber-50 text-amber-700 border border-amber-200",
    danger:
      "bg-red-50 text-red-700 border border-red-200",
    info: "bg-sky-50 text-sky-700 border border-sky-200",
    python:
      "bg-blue-50 text-blue-700 border border-blue-200 font-mono",
    sql: "bg-sky-50 text-sky-700 border border-sky-200 font-mono",
    dax: "bg-purple-50 text-purple-700 border border-purple-200 font-mono",
    statistics:
      "bg-emerald-50 text-emerald-700 border border-emerald-200 font-mono",
    pyspark:
      "bg-amber-50 text-amber-700 border border-amber-200 font-mono",
    hadoop:
      "bg-cyan-50 text-cyan-700 border border-cyan-200 font-mono",
    ml: "bg-fuchsia-50 text-fuchsia-700 border border-fuchsia-200 font-mono",
    pro: "bg-sky-50 text-[#0284C7] border border-sky-200 font-semibold",
  };

  return (
    <span
      className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
      {...props}
    >
      {children}
    </span>
  );
}
