import * as React from "react";
import { cn } from "@/src/lib/utils";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex min-h-[46px] w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm text-white/90 placeholder:text-white/40 transition-colors",
          "focus-visible:outline-none focus-visible:border-[#25D366] focus-visible:ring-2 focus-visible:ring-[#25D366]/30",
          "disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
