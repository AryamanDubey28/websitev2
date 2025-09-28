import React from "react";
import { cn } from "../../lib/utils";

type AnchorProps = React.ComponentPropsWithoutRef<"a">;

type ButtonVariant = "primary" | "ghost";

type ButtonProps = AnchorProps & {
  variant?: ButtonVariant;
  icon?: React.ReactNode;
};

const baseClasses =
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm font-semibold transition-transform duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

const variantClasses: Record<ButtonVariant, string> = {
  primary: "text-white focus-visible:outline-cyan-300",
  ghost: "text-white focus-visible:outline-white/40",
};

const backgroundByVariant: Record<ButtonVariant, React.ReactElement> = {
  primary: (
    <>
      <span
        aria-hidden
        className="absolute inset-0 scale-[0.99] rounded-full border border-white/25 bg-[linear-gradient(140deg,rgba(35,213,201,0.28),rgba(110,80,255,0.42),rgba(224,77,211,0.34))] shadow-[0_18px_45px_rgba(58,39,140,0.45)] backdrop-blur-2xl transition-all duration-300 group-hover:scale-105 group-hover:border-white/35"
      />
      <span
        aria-hidden
        className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.42),transparent_58%)] opacity-60 transition-opacity duration-300 group-hover:opacity-90"
      />
    </>
  ),
  ghost: (
    <span
      aria-hidden
      className="absolute inset-0 scale-[0.98] rounded-full border border-white/[0.18] bg-white/[0.12] opacity-95 backdrop-blur-xl transition-all duration-300 group-hover:scale-105 group-hover:border-white/[0.32] group-hover:bg-white/20"
    />
  ),
};

const sheenOverlay = (
  <span
    aria-hidden
    className="absolute inset-0 translate-y-full rounded-full bg-[linear-gradient(125deg,rgba(255,255,255,0.24),rgba(255,255,255,0))] transition-transform duration-500 group-hover:translate-y-[-40%]"
  />
);

const contentClasses = "relative z-10 inline-flex items-center gap-2";

function renderIcon(icon?: React.ReactNode) {
  if (!icon) return null;
  return <span className="flex h-4 w-4 items-center justify-center">{icon}</span>;
}

export const InteractiveButton = React.forwardRef<HTMLAnchorElement, ButtonProps>(
  ({ children, className, icon, variant = "primary", ...props }, ref) => {
    return (
      <a
        ref={ref}
        className={cn(baseClasses, variantClasses[variant], className)}
        {...props}
      >
        {backgroundByVariant[variant]}
        {sheenOverlay}
        <span className={contentClasses}>
          {renderIcon(icon)}
          <span>{children}</span>
        </span>
      </a>
    );
  }
);

InteractiveButton.displayName = "InteractiveButton";
