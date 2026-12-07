import React from "react";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:
    | "primary"
    | "secondary"
    | "outline"
    | "ghost"
    | "danger"
    | "glow"
    | "accent-sql"
    | "accent-python"
    | "accent-dax";
  size?: "xs" | "sm" | "md" | "lg";
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      isLoading = false,
      leftIcon,
      rightIcon,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] disabled:pointer-events-none disabled:opacity-50 select-none cursor-pointer";

    const sizeStyles = {
      xs: "text-xs px-2.5 py-1 rounded gap-1",
      sm: "text-xs px-3 py-1.5 rounded-md gap-1.5",
      md: "text-sm px-4 py-2 rounded-md gap-2",
      lg: "text-sm px-5 py-2.5 rounded-md gap-2 font-semibold",
    };

    const variantStyles = {
      primary:
        "bg-[#0284C7] hover:bg-[#0369A1] text-white font-semibold shadow-xs active:translate-y-px",
      glow: "bg-[#0078D4] hover:bg-[#106EBE] text-white font-semibold shadow-sm active:translate-y-px border border-[#0078D4]",
      secondary:
        "bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 shadow-2xs active:translate-y-px",
      outline:
        "bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 active:translate-y-px",
      ghost:
        "bg-transparent hover:bg-slate-100 text-slate-600 hover:text-slate-900",
      danger:
        "bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 active:translate-y-px",
      "accent-sql":
        "bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200",
      "accent-python":
        "bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200",
      "accent-dax":
        "bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          baseStyles,
          sizeStyles[size],
          variantStyles[variant],
          className
        )}
        {...props}
      >
        {isLoading && <Loader2 className="w-4 h-4 animate-spin text-current" />}
        {!isLoading && leftIcon}
        <span>{children}</span>
        {!isLoading && rightIcon}
      </button>
    );
  }
);

Button.displayName = "Button";
