"use client";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, CalendarDays, CheckCircle2, ChevronLeft, ChevronRight, Clock, Globe2, Info } from "lucide-react";
import Link from "next/link";
import { EnquiryForm } from "../EnquiryForm";

/* ---------------------------------------------------------------------------
 * BOOKING INTEGRATION PLACEHOLDER
 * If NEXT_PUBLIC_CALENDLY_URL is set, a live Calendly calendar is embedded.
 * Otherwise this built-in flow collects a PREFERRED slot and sends it to
 * /api/enquiry; the Hire72 team confirms the time by email. It does not read
 * real availability, and the UI says so.
 * ------------------------------------------------------------------------- */
const CALENDLY = process.env.NEXT_PUBLIC_CALENDLY_URL;

const TIMES = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "12:00", "13:00", "13:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00"];

function businessDays(count: number) {
  const out: Date[] = [];
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + 1);
  while (out.length < count) {
    if (d.getDay() !== 0 && d.getDay() !== 6) out.push(new Date(d));
    d.setDate(d.getDate() + 1);
  }
  return out;
}
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const fmt12 = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
};

export function BookingFlow() {
  if (CALENDLY) {
    return (
      <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-line">
        <iframe title="Book a demo call with Hire72" src={`${CALENDLY}${CALENDLY.includes("?") ? "&" : "?"}hide_gdpr_banner=1`} className="h-[760px] w-full" />
      </div>
    );
  }
  return <BuiltInScheduler />;
}

function BuiltInScheduler() {
  const days = useMemo(() => businessDays(15), []);
  const [tz, setTz] = useState("your local time");
  const [page, setPage] = useState(0);
  const [date, setDate] = useState<Date | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [who, setWho] = useState<{ name: string; email: string } | null>(null);

  useEffect(() => {
    try {
      setTz(Intl.DateTimeFormat().resolvedOptions().timeZone);
    } catch {}
  }, []);

  const perPage = 5;
  const visible = days.slice(page * perPage, page * perPage + perPage);
  const pages = Math.ceil(days.length / perPage);
  const dateLabel = date?.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-line">
      {/* progress */}
      <ol className="grid grid-cols-3 border-b border-line text-[11px] font-bold uppercase tracking-[0.14em]">
        {["Date & time", "Your details", "Confirmation"].map((l, i) => {
          const n = (i + 1) as 1 | 2 | 3;
          return (
            <li key={l} aria-current={step === n ? "step" : undefined} className={`flex items-center gap-2 px-4 py-4 sm:px-6 ${step >= n ? "text-brand-700" : "text-ink-mute"} ${i ? "border-l border-line" : ""}`}>
              <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] ${step > n ? "bg-brand-700 text-white" : step === n ? "bg-brand-100 text-brand-800" : "bg-mist text-ink-mute"}`}>{n}</span>
              <span className="hidden sm:inline">{l}</span>
            </li>
          );
        })}
      </ol>

      <AnimatePresence mode="wait" initial={false}>
        {step === 1 && (
          <motion.div key="s1" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} className="p-6 sm:p-8">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 font-display text-lg font-bold text-navy"><CalendarDays className="h-5 w-5 text-brand-600" aria-hidden /> Select a date</h2>
              <div className="flex gap-1">
                <button type="button" onClick={() => setPage((p) => Math.max(0, p - 1))} disabled={page === 0} aria-label="Earlier dates" className="focus-ring grid h-9 w-9 place-items-center rounded-full ring-1 ring-line disabled:opacity-30"><ChevronLeft className="h-4 w-4" /></button>
                <button type="button" onClick={() => setPage((p) => Math.min(pages - 1, p + 1))} disabled={page === pages - 1} aria-label="Later dates" className="focus-ring grid h-9 w-9 place-items-center rounded-full ring-1 ring-line disabled:opacity-30"><ChevronRight className="h-4 w-4" /></button>
              </div>
            </div>
            <div role="radiogroup" aria-label="Available dates" className="mt-5 grid grid-cols-5 gap-2">
              {visible.map((d) => {
                const on = date && iso(d) === iso(date);
                return (
                  <button
                    key={iso(d)}
                    type="button"
                    role="radio"
                    aria-checked={!!on}
                    aria-label={d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}
                    onClick={() => { setDate(d); setTime(null); }}
                    className={`focus-ring flex flex-col items-center rounded-xl py-3 transition ${on ? "bg-brand-700 text-white" : "bg-mist text-navy hover:bg-brand-50"}`}
                  >
                    <span className={`text-[10px] font-bold uppercase tracking-[0.12em] ${on ? "text-brand-200" : "text-ink-mute"}`}>{d.toLocaleDateString("en-GB", { weekday: "short" })}</span>
                    <span className="mt-1 font-display text-2xl font-extrabold">{d.getDate()}</span>
                    <span className={`text-[11px] ${on ? "text-white/80" : "text-ink-mute"}`}>{d.toLocaleDateString("en-GB", { month: "short" })}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 font-display text-lg font-bold text-navy"><Clock className="h-5 w-5 text-brand-600" aria-hidden /> Select a time</h2>
              <span className="flex items-center gap-1.5 text-[12px] text-ink-mute"><Globe2 className="h-3.5 w-3.5" aria-hidden /> Times shown in {tz}</span>
            </div>
            {date ? (
              <div role="radiogroup" aria-label="Available times" className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-4">
                {TIMES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    role="radio"
                    aria-checked={time === t}
                    onClick={() => setTime(t)}
                    className={`focus-ring rounded-lg py-2.5 text-sm font-semibold transition ${time === t ? "bg-brand-700 text-white" : "text-navy ring-1 ring-inset ring-line hover:ring-brand-400"}`}
                  >
                    {fmt12(t)}
                  </button>
                ))}
              </div>
            ) : (
              <p className="mt-5 rounded-lg border border-dashed border-line py-8 text-center text-sm text-ink-mute">Choose a date to see time slots.</p>
            )}

            <div className="mt-8 flex flex-col-reverse items-stretch gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[13px] text-ink-soft">{date && time ? <>Selected: <strong className="text-navy">{dateLabel}, {fmt12(time)}</strong></> : "30-minute video call"}</p>
              <button
                type="button"
                disabled={!date || !time}
                onClick={() => setStep(2)}
                className="focus-ring inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand-700 px-6 font-display text-[13px] font-bold uppercase tracking-[0.08em] text-white transition hover:bg-brand-800 disabled:cursor-not-allowed disabled:bg-brand-200"
              >
                Continue <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}

        {step === 2 && date && time && (
          <motion.div key="s2" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} className="p-6 sm:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-brand-50 px-4 py-3">
              <p className="text-sm text-navy"><strong>{dateLabel}</strong> · {fmt12(time)} <span className="text-ink-mute">({tz})</span></p>
              <button type="button" onClick={() => setStep(1)} className="focus-ring inline-flex items-center gap-1 rounded text-sm font-bold text-brand-700"><ArrowLeft className="h-4 w-4" /> Change</button>
            </div>
            <EnquiryForm
              compact
              kind="booking"
              slot={{ date: iso(date), time, timezone: tz }}
              submitLabel="Book a Demo Call"
              onSuccess={(d) => { setWho({ name: d.fullName, email: d.workEmail }); setStep(3); }}
            />
          </motion.div>
        )}

        {step === 3 && date && time && (
          <motion.div key="s3" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="p-8 sm:p-12" role="status">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-brand-50 text-brand-700"><CheckCircle2 className="h-7 w-7" /></span>
            <h2 className="mt-6 font-display text-3xl font-extrabold tracking-tight text-navy">Request received{who ? `, ${who.name.split(" ")[0]}` : ""}.</h2>
            <p className="mt-3 max-w-lg text-ink-soft">
              You&apos;ve requested a demo call on <strong className="text-navy">{dateLabel}</strong> at <strong className="text-navy">{fmt12(time)}</strong> ({tz}).
              Our team will confirm the time and send a calendar invite to <strong className="text-navy">{who?.email}</strong>. If that slot is no longer available, we&apos;ll suggest the nearest alternative.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/" className="focus-ring inline-flex h-12 items-center rounded-full bg-brand-700 px-6 font-display text-[13px] font-bold uppercase tracking-[0.08em] text-white hover:bg-brand-800">Back to home</Link>
              <Link href="/case-studies" className="focus-ring inline-flex h-12 items-center rounded-full px-6 font-display text-[13px] font-bold uppercase tracking-[0.08em] text-navy ring-1 ring-inset ring-line hover:ring-brand-300">See our impact</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {step !== 3 && (
        <p className="flex gap-2 border-t border-line bg-mist px-6 py-3 text-[12px] text-ink-mute sm:px-8">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
          Your chosen time is sent as a request. Our team confirms every call by email with a calendar invite.
        </p>
      )}
    </div>
  );
}
