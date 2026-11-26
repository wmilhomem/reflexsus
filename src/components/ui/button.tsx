import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/src/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-xl font-medium transition-all duration-150 ease-out active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07100C] cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-[#25D366] text-[#04140B] font-semibold hover:bg-[#20BD5A] hover:-translate-y-0.5 shadow-[0_10px_30px_-8px_rgba(37,211,102,0.45)]",
        secondary:
          "bg-white/[0.06] text-white/90 border border-white/15 hover:bg-white/[0.11] hover:border-white/25 hover:-translate-y-0.5",
        ghost:
          "text-white/75 hover:text-white hover:bg-white/[0.06]",
        gold:
          "bg-[#D4AF6A]/15 text-[#D4AF6A] border border-[#D4AF6A]/40 hover:bg-[#D4AF6A]/25",
      },
      size: {
        default: "min-h-[44px] px-5 py-2.5 text-sm",
        sm: "min-h-[40px] px-4 py-2 text-xs",
        lg: "min-h-[48px] px-7 py-3.5 text-base",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
