import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { profile } from "@/content/profile";

export function SiteFooter() {
  return (
    <footer className="border-t border-stone bg-ivory py-12 text-charcoal">
      <div className="mx-auto flex max-w-[1160px] flex-col gap-8 px-4 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-navy">
            {profile.displayName.toUpperCase()}
          </p>
          <p className="mt-2 font-mono text-xs text-teal-dark">
            {profile.descriptor}
          </p>
          <p className="mt-3 max-w-md text-xs leading-relaxed text-muted-foreground">
            Personal academic and professional portfolio. All listed educational,
            internship, and research records reflect baseline documentation
            maintained for accuracy.
          </p>
        </div>

        <div className="flex flex-col items-start gap-4 md:items-end">
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-navy">
              <li>
                <Link href="/#research" className="hover:underline underline-offset-4">
                  Research
                </Link>
              </li>
              <li>
                <Link href="/#experience" className="hover:underline underline-offset-4">
                  Experience
                </Link>
              </li>
              <li>
                <Link href="/#highlights" className="hover:underline underline-offset-4">
                  Highlights
                </Link>
              </li>
              <li>
                <Link href="/#about" className="hover:underline underline-offset-4">
                  About
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="hover:underline underline-offset-4">
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/#top"
                  className="inline-flex items-center gap-1 rounded-md border border-stone bg-white px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-navy transition-colors hover:border-navy"
                >
                  <span>Top</span>
                  <ArrowUp className="h-3 w-3" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </nav>
          <p className="font-mono text-[11px] text-muted-foreground">
            &copy; 2026 {profile.fullName}
          </p>
        </div>
      </div>
    </footer>
  );
}
