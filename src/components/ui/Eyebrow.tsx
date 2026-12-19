import { cn } from "@/lib/cn";

interface EyebrowProps {
  children: React.ReactNode;
  tone?: "dark" | "light";
  className?: string;
}

export function Eyebrow({ children, tone = "dark", className }: EyebrowProps) {
  return (
    <p
      className={cn(
        "flex items-center gap-2.5 font-sans text-[10px] font-bold uppercase tracking-[0.2em] sm:text-[11px] sm:tracking-[0.24em]",
        tone === "light" ? "text-gold-300" : "text-gold-600",
        className,
      )}
    >
      <span className="h-0.5 w-6 shrink-0 bg-current" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}
