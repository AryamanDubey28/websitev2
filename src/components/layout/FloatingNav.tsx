"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { MouseEvent } from "react";

import { navItems as defaultNavItems, type NavItem } from "../../content/home";
import { cn } from "../../lib/utils";
import { InteractiveButton } from "../ui/Buttons";

const navPillBase =
  "relative flex items-center gap-2 rounded-full px-4 py-2 transition-all duration-300";

const navPillActive =
  "text-white shadow-[0_12px_32px_rgba(132,0,255,0.25)] before:absolute before:inset-0 before:rounded-full before:bg-white/15 before:backdrop-blur-sm before:content-['']";

const navPillIdle =
  "text-white/65 hover:text-white before:absolute before:inset-0 before:rounded-full before:bg-white/0 before:transition-colors before:duration-300 before:content-[''] hover:before:bg-white/10";

type FloatingNavProps = {
  activeSection?: string;
  navItems?: NavItem[];
  brandHref?: string;
  ctaHref?: string;
  ctaLabel?: string;
};

function ArrowUpRightIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M7 7h10v10" />
      <path d="m7 17 10-10" />
    </svg>
  );
}

function MenuIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function CloseIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M6 6l12 12M18 6l-12 12" />
    </svg>
  );
}

export function FloatingNav({
  activeSection,
  navItems = defaultNavItems,
  brandHref = "#home",
  ctaHref = "/use-cases",
  ctaLabel = "See Use Cases",
}: FloatingNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const firstHashItem = navItems.find((item) => item.href.startsWith("#"));
  const active = activeSection ?? firstHashItem?.href.slice(1) ?? "";

  useEffect(() => {
    if (!menuOpen) {
      document.body.style.removeProperty("overflow");
      return () => {};
    }

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleRouteChange = () => setMenuOpen(false);
    window.addEventListener("hashchange", handleRouteChange);
    return () => window.removeEventListener("hashchange", handleRouteChange);
  }, [menuOpen]);

  const handleNavLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("#")) {
      const id = href.slice(1);
      const target = document.getElementById(id);

      if (target) {
        event.preventDefault();
        const headerOffset = 110;
        const elementPosition = target.getBoundingClientRect().top + window.scrollY;
        const offsetPosition = Math.max(elementPosition - headerOffset, 0);

        window.history.replaceState(null, "", href);
        window.scrollTo({ top: offsetPosition, behavior: "smooth" });
      }
    }

    setMenuOpen(false);
  };

  const renderNavLink = (item: NavItem) => {
    const isHashLink = item.href.startsWith("#");
    const id = isHashLink ? item.href.slice(1) : item.href;
    const isActive = isHashLink && id === active;

    return (
      <Link
        key={item.href}
        href={item.href}
        className={cn(navPillBase, isActive ? navPillActive : navPillIdle)}
        onClick={(event) => handleNavLinkClick(event, item.href)}
      >
        {isActive && (
          <span className="relative z-10 inline-block h-2 w-2 rounded-full bg-gradient-to-r from-teal-400 to-purple-400" />
        )}
        <span className="relative z-10">{item.label}</span>
      </Link>
    );
  };

  return (
    <header className="pointer-events-none sticky top-6 z-[60] flex justify-center px-4">
      <div className="pointer-events-auto relative w-full max-w-5xl">
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-r from-purple-500/30 via-cyan-400/15 to-purple-500/30 opacity-60 blur-xl"
          aria-hidden
        />
        <nav className="relative flex items-center justify-between gap-6 rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 shadow-[0_20px_60px_rgba(7,6,22,0.35)] backdrop-blur-2xl before:absolute before:-inset-px before:-z-10 before:rounded-full before:bg-[radial-gradient(circle_at_top,rgba(113,63,255,0.35),rgba(8,8,24,0.15))] before:opacity-60 before:content-['']">
          <Link
            href={brandHref}
            onClick={(event) => handleNavLinkClick(event, brandHref)}
            className="flex items-center gap-2 text-base font-semibold text-white transition-transform duration-300 hover:scale-105"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-teal-400 via-purple-500 to-indigo-500 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(88,28,255,0.35)]">
              A
            </span>
            <span className="bg-gradient-to-r from-teal-200 via-purple-200 to-white bg-clip-text text-transparent">
              Async Studios
            </span>
          </Link>

          <div className="hidden items-center gap-6 md:flex">
            <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1 text-sm text-white/60 backdrop-blur-md">
              {navItems.map(renderNavLink)}
            </div>
            {ctaHref && ctaLabel && (
              <InteractiveButton
                href={ctaHref}
                icon={<ArrowUpRightIcon className="h-4 w-4" />}
                className="shadow-[0_20px_50px_rgba(76,0,255,0.4)]"
                onClick={() => setMenuOpen(false)}
              >
                {ctaLabel}
              </InteractiveButton>
            )}
          </div>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white transition-all duration-300 hover:border-white/25 md:hidden"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          >
            {menuOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </nav>

        {menuOpen && (
          <div className="absolute inset-x-0 top-[calc(100%+1rem)] z-40 overflow-hidden rounded-3xl border border-white/10 bg-[rgba(6,6,14,0.95)] shadow-[0_25px_80px_rgba(9,9,26,0.45)] backdrop-blur-2xl md:hidden">
            <div className="flex flex-col gap-4 px-6 py-6 text-lg text-white">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={(event) => handleNavLinkClick(event, item.href)}
                  className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-base font-medium transition-colors duration-300 hover:border-white/20"
                >
                  {item.label}
                </Link>
              ))}
              {ctaHref && ctaLabel && (
                <InteractiveButton
                  href={ctaHref}
                  icon={<ArrowUpRightIcon className="h-4 w-4" />}
                  className="text-center"
                  onClick={() => setMenuOpen(false)}
                >
                  {ctaLabel}
                </InteractiveButton>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
