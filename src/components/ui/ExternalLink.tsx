import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ExternalLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  showIcon?: boolean;
};

export function ExternalLink({
  href,
  children,
  className,
  showIcon = true,
}: ExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center gap-1.5 underline decoration-stone underline-offset-4 transition-colors hover:text-navy hover:decoration-navy",
        className
      )}
    >
      <span>{children}</span>
      {showIcon ? (
        <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
      ) : null}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
