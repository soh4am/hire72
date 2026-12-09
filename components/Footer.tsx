import Link from "next/link";
import { Logo } from "./ui/Logo";
import { footerNav, site, bookingLink } from "@/lib/site";

const TBC = "To be confirmed";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line bg-white">
      <div className="container grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo />
          <p className="mt-6 max-w-sm font-display text-2xl font-extrabold leading-tight tracking-tight text-navy">
            {site.tagline}
          </p>
          <p className="mt-3 text-sm text-ink-mute">{site.promise}</p>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-ink-mute">Explore</p>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 md:grid-cols-1">
            {footerNav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="focus-ring rounded text-[15px] text-ink-soft transition hover:text-brand-700">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link {...bookingLink} className="focus-ring rounded text-[15px] font-semibold text-brand-700 hover:text-brand-900">
                Book a Demo Call
              </Link>
            </li>
          </ul>
        </nav>
        <div className="md:col-span-4">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-ink-mute">Contact</p>
          <dl className="mt-5 space-y-3 text-[15px]">
            <div className="flex gap-3">
              <dt className="w-20 shrink-0 text-ink-mute">Email</dt>
              <dd className="text-ink-soft">
                {site.contact.email ? (
                  <a href={`mailto:${site.contact.email}`} className="focus-ring rounded hover:text-brand-700">{site.contact.email}</a>
                ) : TBC}
              </dd>
            </div>
            <div className="flex gap-3">
              <dt className="w-20 shrink-0 text-ink-mute">Phone</dt>
              <dd className="text-ink-soft">
                {site.contact.phone ? (
                  <a href={`tel:${site.contact.phone.replace(/[^+\d]/g, "")}`} className="focus-ring rounded hover:text-brand-700">{site.contact.phone}</a>
                ) : TBC}
              </dd>
            </div>
            <div className="flex gap-3">
              <dt className="w-20 shrink-0 text-ink-mute">Office</dt>
              <dd className="text-ink-soft">{site.contact.address || TBC}</dd>
            </div>
          </dl>
          {site.social.length > 0 && (
            <ul className="mt-6 flex gap-4">
              {site.social.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="focus-ring rounded text-sm font-semibold text-brand-700">{s.label}</a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container flex flex-col gap-2 py-6 text-xs text-ink-mute sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Hire72. All rights reserved.</p>
          <p>{site.promise}</p>
        </div>
      </div>
    </footer>
  );
}
