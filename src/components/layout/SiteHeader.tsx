import Link from "next/link";
import { profile } from "@/content/profile";
import { HeaderNav, type NavItem } from "@/components/layout/HeaderNav";
import { MobileNavigation } from "@/components/layout/MobileNavigation";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";
import { Button } from "@/components/ui/button";

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/#top", sectionId: "top" },
  { label: "Research", href: "/#research", sectionId: "research" },
  { label: "Experience", href: "/#experience", sectionId: "experience" },
  { label: "Highlights", href: "/#highlights", sectionId: "highlights" },
  { label: "About", href: "/#about", sectionId: "about" },
  { label: "Contact", href: "/#contact", sectionId: "contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-stone bg-ivory/90 backdrop-blur-md">
      <div className="relative mx-auto flex h-15 max-w-[1080px] items-center justify-between px-4 sm:h-16 sm:px-8">
        <Link
          href="/"
          className="group inline-flex items-baseline gap-2.5 text-navy"
        >
          <span className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-navy transition-colors group-hover:text-teal-dark">
            {profile.displayName.toUpperCase()}
          </span>
          <span className="hidden font-mono text-[11px] text-teal-dark sm:inline">
            · B.Pharm
          </span>
        </Link>

        <HeaderNav items={NAV_ITEMS} />

        <div className="hidden md:block">
          <Button asChild size="default" className="h-9 px-4">
            <Link href="/#contact">Let&apos;s connect</Link>
          </Button>
        </div>

        <MobileNavigation items={NAV_ITEMS} />
      </div>

      <ScrollProgressBar />
    </header>
  );
}
