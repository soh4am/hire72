"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { Logo } from "./ui/Logo";
import { nav, bookingUrl, type NavItem } from "@/lib/site";

/**
 * Ribbon navigation: a solid deep-blue band with uppercase, widely tracked
 * labels. From 1024px the full ribbon with dropdowns shows; below that a
 * scrollable ribbon row keeps every tab visible. Dropdowns open on hover, on
 * click of the chevron, or via keyboard (ArrowDown; Escape closes).
 */
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false); // mobile drawer
  const [menu, setMenu] = useState<string | null>(null); // desktop dropdown
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openedAt = useRef(0);
  const ribbonRef = useRef<HTMLUListElement>(null);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setMenu(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    setOpen(false);
    setMenu(null);
    // keep the current page's tab visible in the small-screen ribbon
    const list = ribbonRef.current;
    const active = list?.querySelector<HTMLElement>("[aria-current=page]");
    if (list && active) {
      const li = active.parentElement as HTMLElement;
      list.scrollTo({ left: li.offsetLeft - (list.clientWidth - li.offsetWidth) / 2, behavior: "auto" });
    }
  }, [pathname]);

  const enter = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMenu((m) => {
      if (m !== label) openedAt.current = Date.now();
      return label;
    });
  };
  const leave = () => {
    closeTimer.current = setTimeout(() => setMenu(null), 140);
  };
  // Click on the chevron: if hover just opened this menu, keep it open instead of toggling shut.
  const toggle = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMenu((m) => {
      if (m === label && Date.now() - openedAt.current < 500) return m;
      openedAt.current = Date.now();
      return m === label ? null : label;
    });
  };

  // Device preview pages render the site inside frames; no chrome around them.
  if (pathname.startsWith("/preview")) return null;

  return (
    <header className={`fixed inset-x-0 top-0 z-50 bg-brand-900 transition-shadow duration-300 ${scrolled ? "shadow-[0_10px_30px_-12px_rgba(6,38,111,.55)]" : ""}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-navy">
        Skip to content
      </a>
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brand-400/60 to-transparent" />

      <div className="container flex h-[72px] items-center justify-between gap-6">
        <Logo inverted />

        <nav aria-label="Primary" className="hidden h-full lg:block">
          <ul className="flex h-full items-center gap-0 xl:gap-1">
            {nav.map((n) => (
              <DesktopItem
                key={n.href}
                item={n}
                active={isActive(n.href)}
                open={menu === n.label}
                onEnter={() => n.children && enter(n.label)}
                onLeave={leave}
                onToggle={() => toggle(n.label)}
                onClose={() => setMenu(null)}
              />
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <Link
            href={bookingUrl}
            className="focus-ring inline-flex h-10 items-center whitespace-nowrap rounded-full bg-white px-3.5 font-display text-[10.5px] font-bold uppercase tracking-[0.08em] text-brand-900 transition hover:bg-brand-100 sm:h-11 sm:px-5 sm:text-[12px] sm:tracking-[0.12em]"
          >
            Book a Demo Call
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="focus-ring grid h-10 w-10 place-items-center rounded-full text-white ring-1 ring-inset ring-white/25 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Ribbon row for screens narrower than a laptop: every tab stays visible */}
      <nav aria-label="Sections" className="border-t border-white/10 lg:hidden">
        <ul ref={ribbonRef} className="container flex h-[46px] items-center gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {nav.map((n) => {
            const on = isActive(n.href);
            return (
              <li key={n.href} className="relative h-full shrink-0">
                <Link
                  href={n.href}
                  aria-current={on ? "page" : undefined}
                  className={`focus-ring flex h-full items-center whitespace-nowrap px-3 font-display text-[11.5px] font-semibold uppercase tracking-[0.12em] ${on ? "text-white" : "text-white/70"}`}
                >
                  {n.label}
                </Link>
                <span aria-hidden className={`absolute bottom-0 left-3 right-3 h-[3px] rounded-t bg-brand-400 transition-transform ${on ? "scale-x-100" : "scale-x-0"}`} />
              </li>
            );
          })}
        </ul>
      </nav>

      <AnimatePresence>{open && <MobileMenu isActive={isActive} onNavigate={() => setOpen(false)} />}</AnimatePresence>
    </header>
  );
}

function DesktopItem({
  item,
  active,
  open,
  onEnter,
  onLeave,
  onToggle,
  onClose,
}: {
  item: NavItem;
  active: boolean;
  open: boolean;
  onEnter: () => void;
  onLeave: () => void;
  onToggle: () => void;
  onClose: () => void;
}) {
  const panelId = `menu-${item.label.toLowerCase().replace(/\W+/g, "-")}`;
  const firstLink = useRef<HTMLAnchorElement>(null);

  return (
    <li
      className="relative flex h-full items-center"
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) onClose();
      }}
    >
      <Link
        href={item.href}
        aria-current={active ? "page" : undefined}
        className={`focus-ring relative flex items-center rounded py-2 pl-2.5 font-display text-[12px] font-semibold uppercase tracking-[0.1em] transition-colors xl:pl-3.5 xl:text-[13px] xl:tracking-[0.14em] 2xl:text-[14px] ${
          item.children ? "pr-0.5" : "pr-2.5 xl:pr-3.5"
        } ${active || open ? "text-white" : "text-white/75 hover:text-white"}`}
      >
        {item.label}
      </Link>
      {item.children && (
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={`${item.label} menu`}
          onClick={onToggle}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              if (!open) onToggle();
              setTimeout(() => firstLink.current?.focus(), 30);
            }
          }}
          className={`focus-ring mr-1 grid h-7 w-6 place-items-center rounded transition xl:mr-2 ${open || active ? "text-white" : "text-white/60 hover:text-white"}`}
        >
          <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`} aria-hidden />
        </button>
      )}
      <span
        aria-hidden
        className={`absolute bottom-0 left-2.5 right-2.5 h-[3px] origin-left rounded-t bg-brand-400 transition-transform duration-300 xl:left-3.5 xl:right-3.5 ${active ? "scale-x-100" : "scale-x-0"}`}
      />

      <AnimatePresence>
        {item.children && open && (
          <motion.div
            id={panelId}
            initial={{ y: -8 }}
            animate={{ y: 0 }}
            exit={{ y: -8, opacity: 0, transition: { duration: 0.1 } }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute left-0 top-full z-10 w-[320px]"
          >
            <ul className="overflow-hidden rounded-b-xl border-t-[3px] border-brand-400 bg-white py-2 shadow-lift ring-1 ring-line">
              {item.children.map((c, i) => (
                <li key={c.href + c.label}>
                  <Link
                    ref={i === 0 ? firstLink : undefined}
                    href={c.href}
                    onClick={onClose}
                    className="focus-ring group flex items-start justify-between gap-3 px-5 py-3 transition hover:bg-brand-50 focus-visible:bg-brand-50"
                  >
                    <span>
                      <span className="block font-display text-[14px] font-bold text-navy group-hover:text-brand-700">{c.label}</span>
                      {c.note && <span className="mt-0.5 block text-[12.5px] text-ink-mute">{c.note}</span>}
                    </span>
                    <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-brand-300 transition group-hover:text-brand-700" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

function MobileMenu({ isActive, onNavigate }: { isActive: (h: string) => boolean; onNavigate: () => void }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  return (
    <motion.nav
      id="mobile-menu"
      aria-label="Mobile"
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "calc(100dvh - 118px)" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="overflow-y-auto bg-brand-900 lg:hidden"
    >
      <ul className="container flex flex-col pb-10 pt-2">
        {nav.map((n) => {
          const ex = expanded === n.label;
          return (
            <li key={n.href} className="border-b border-white/10">
              <div className="flex items-center justify-between">
                <Link
                  href={n.href}
                  onClick={onNavigate}
                  aria-current={isActive(n.href) ? "page" : undefined}
                  className={`focus-ring flex-1 py-4 font-display text-lg font-semibold uppercase tracking-[0.14em] ${isActive(n.href) ? "text-brand-300" : "text-white"}`}
                >
                  {n.label}
                </Link>
                {n.children && (
                  <button
                    type="button"
                    onClick={() => setExpanded(ex ? null : n.label)}
                    aria-expanded={ex}
                    aria-label={`Show ${n.label} sections`}
                    className="focus-ring grid h-10 w-10 place-items-center rounded-full text-white/80 ring-1 ring-white/20"
                  >
                    <ChevronDown className={`h-4 w-4 transition-transform ${ex ? "rotate-180" : ""}`} />
                  </button>
                )}
              </div>
              <AnimatePresence initial={false}>
                {n.children && ex && (
                  <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    {n.children.map((c) => (
                      <li key={c.href + c.label}>
                        <Link href={c.href} onClick={onNavigate} className="focus-ring block py-2.5 pl-4 text-[15px] text-white/75 hover:text-white">
                          {c.label}
                        </Link>
                      </li>
                    ))}
                    <li className="h-3" />
                  </motion.ul>
                )}
              </AnimatePresence>
            </li>
          );
        })}
        <li className="pt-8">
          <Link
            href={bookingUrl}
            onClick={onNavigate}
            className="focus-ring flex h-14 w-full items-center justify-center rounded-full bg-white font-display text-[13px] font-bold uppercase tracking-[0.12em] text-brand-900"
          >
            Book a Demo Call
          </Link>
        </li>
      </ul>
    </motion.nav>
  );
}
