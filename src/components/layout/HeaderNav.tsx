"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export type NavItem = {
  label: string;
  href: string;
  sectionId: string;
};

type HeaderNavProps = {
  items: NavItem[];
};

export function HeaderNav({ items }: HeaderNavProps) {
  const pathname = usePathname();
  const [scrollActiveId, setScrollActiveId] = useState<string>("top");

  useEffect(() => {
    if (pathname !== "/") {
      return;
    }

    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;

      const elements = items
        .map((item) => document.getElementById(item.sectionId))
        .filter((el): el is HTMLElement => Boolean(el));

      if (!elements.length) return;

      const docHeight = document.documentElement.scrollHeight;
      const reachedBottom =
        window.innerHeight + window.scrollY >= docHeight - 24;

      if (reachedBottom) {
        const lastId = elements[elements.length - 1]?.id;
        if (lastId) {
          setScrollActiveId((prev) => (prev === lastId ? prev : lastId));
        }
        return;
      }

      // Reference line just below the sticky header (72px)
      const probeY = Math.min(180, Math.max(120, window.innerHeight * 0.25));
      let currentId = elements[0].id;

      for (const el of elements) {
        if (el.getBoundingClientRect().top <= probeY) {
          currentId = el.id;
        } else {
          break;
        }
      }

      setScrollActiveId((prev) => (prev === currentId ? prev : currentId));
    };

    const scheduleUpdate = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateActiveSection);
    };

    // Sync once on mount via rAF (avoids synchronous setState in effect)
    scheduleUpdate();

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [items, pathname]);

  const activeId =
    pathname !== "/"
      ? pathname.startsWith("/research")
        ? "research"
        : pathname.startsWith("/experience")
          ? "experience"
          : ""
      : scrollActiveId;

  return (
    <nav aria-label="Primary navigation" className="hidden md:block">
      <ul className="flex items-center gap-1">
        {items.map((item) => {
          const isActive = activeId === item.sectionId;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "relative rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                  isActive
                    ? "text-navy"
                    : "text-charcoal/80 hover:text-navy"
                )}
              >
                <span className="relative z-10">{item.label}</span>
                {isActive ? (
                  <motion.span
                    layoutId="active-nav-pill"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 34,
                    }}
                    className="absolute inset-0 rounded-lg border border-stone/80 bg-white shadow-2xs"
                  />
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
