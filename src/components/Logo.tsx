import Link from "next/link";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/cn";

interface LogoProps {
  tone?: "dark" | "light";
  onClick?: () => void;
}

/** Marca do corretor: nome em sans forte, com o sobrenome em peso leve (como na referência). */
export function Logo({ tone = "light", onClick }: LogoProps) {
  const isLight = tone === "light";
  const [firstName, ...rest] = siteConfig.name.split(" ");
  const lastName = rest.join(" ");

  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label={`${siteConfig.name} — página inicial`}
      className="flex min-w-0 flex-col leading-none"
    >
      <span
        className={cn(
          "whitespace-nowrap font-display text-[21px] font-extrabold uppercase tracking-[-0.01em] sm:text-[23px]",
          isLight ? "text-white" : "text-navy-950",
        )}
      >
        {firstName}{" "}
        <span className="font-normal opacity-75">{lastName}</span>
      </span>
      <span
        className={cn(
          "mt-1.5 whitespace-nowrap text-[8px] font-bold uppercase tracking-[0.24em] sm:text-[8.5px]",
          isLight ? "text-gold-400" : "text-gold-600",
        )}
      >
        {siteConfig.role}
      </span>
    </Link>
  );
}
