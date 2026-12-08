"use client";
import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { countries, validateEnquiry, type EnquiryPayload } from "@/lib/validation";

type Fields = Omit<EnquiryPayload, "kind" | "slot">;
const empty: Fields = { fullName: "", workEmail: "", companyName: "", companyWebsite: "", country: "", roles: "", positions: "", message: "", website_hp: "" };

type Props = {
  kind?: EnquiryPayload["kind"];
  slot?: EnquiryPayload["slot"];
  submitLabel?: string;
  onSuccess?: (data: Fields) => void;
  compact?: boolean;
};

export function EnquiryForm({ kind = "enquiry", slot = null, submitLabel = "Submit Enquiry", onSuccess, compact = false }: Props) {
  const [data, setData] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const next = { ...data, [k]: e.target.value };
    setData(next);
    if (touched[k]) setErrors(validateEnquiry({ ...next, kind, slot }));
  };
  const blur = (k: keyof Fields) => () => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors(validateEnquiry({ ...data, kind, slot }));
  };

  async function submit(e: FormEvent) {
    e.preventDefault();
    const errs = validateEnquiry({ ...data, kind, slot });
    setErrors(errs);
    setTouched(Object.fromEntries(Object.keys(empty).map((k) => [k, true])));
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, kind, slot }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (json.errors) setErrors(json.errors);
        throw new Error(json.error || "Request failed");
      }
      setStatus("done");
      onSuccess?.(data);
    } catch {
      setStatus("error");
    }
  }

  const err = (k: string) => (touched[k] ? errors[k] : undefined);

  if (status === "done" && !onSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        role="status"
        className="flex flex-col items-start rounded-2xl bg-white p-8 ring-1 ring-line sm:p-10"
      >
        <span className="grid h-12 w-12 place-items-center rounded-full bg-brand-50 text-brand-700">
          <CheckCircle2 className="h-6 w-6" />
        </span>
        <h3 className="mt-6 font-display text-3xl font-extrabold tracking-tight text-navy">Thank you, {data.fullName.split(" ")[0]}.</h3>
        <p className="mt-3 max-w-md text-ink-soft">
          We&apos;ve received your enquiry. A member of our team will be in touch at <strong className="text-navy">{data.workEmail}</strong> to
          discuss your hiring requirements.
        </p>
        <button
          type="button"
          onClick={() => {
            setData(empty);
            setTouched({});
            setErrors({});
            setStatus("idle");
          }}
          className="focus-ring mt-8 rounded text-sm font-bold text-brand-700 hover:text-brand-900"
        >
          Submit another enquiry
        </button>
      </motion.div>
    );
  }

  const Field = ({ k, label, required, children, span = 1, hint }: { k: keyof Fields; label: string; required?: boolean; children: React.ReactNode; span?: 1 | 2; hint?: string }) => (
    <div className={span === 2 ? "sm:col-span-2" : ""}>
      <label htmlFor={`f-${k}`} className="mb-1.5 block text-[13px] font-semibold text-navy">
        {label}
        {required ? <span className="text-brand-600"> *</span> : <span className="font-normal text-ink-mute"> (optional)</span>}
      </label>
      {children}
      <AnimatePresence>
        {err(k) ? (
          <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} id={`e-${k}`} className="mt-1.5 text-[13px] text-red-600">
            {err(k)}
          </motion.p>
        ) : hint ? (
          <p className="mt-1.5 text-[12px] text-ink-mute">{hint}</p>
        ) : null}
      </AnimatePresence>
    </div>
  );
  const a = (k: keyof Fields) => ({
    id: `f-${k}`,
    name: k,
    value: data[k] ?? "",
    onChange: set(k),
    onBlur: blur(k),
    "aria-invalid": !!err(k),
    "aria-describedby": err(k) ? `e-${k}` : undefined,
    className: "field",
  });

  return (
    <form noValidate onSubmit={submit} className={`grid gap-5 sm:grid-cols-2 ${compact ? "" : "rounded-2xl bg-white p-6 ring-1 ring-line sm:p-8"}`}>
      {Field({ k: "fullName", label: "Full Name", required: true, children: <input {...a("fullName")} autoComplete="name" /> })}
      {Field({ k: "workEmail", label: "Work Email", required: true, children: <input {...a("workEmail")} type="email" autoComplete="email" inputMode="email" /> })}
      {Field({ k: "companyName", label: "Company Name", required: true, children: <input {...a("companyName")} autoComplete="organization" /> })}
      {Field({ k: "companyWebsite", label: "Company Website", children: <input {...a("companyWebsite")} type="url" inputMode="url" placeholder="yourcompany.com" autoComplete="url" /> })}
      {Field({
        k: "country",
        label: "Country",
        required: true,
        children: (
          <select {...a("country")} autoComplete="country-name">
            <option value="">Select country</option>
            {countries.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        ),
      })}
      {Field({ k: "positions", label: "Number of Positions", children: <input {...a("positions")} inputMode="numeric" placeholder="e.g. 5 or 10+" /> })}
      {Field({ k: "roles", label: "Roles You Are Hiring For", required: true, span: 2, children: <input {...a("roles")} placeholder="e.g. AI Engineers, SDRs, Customer Success Managers" /> })}
      {Field({ k: "message", label: "Additional Information", span: 2, children: <textarea {...a("message")} rows={compact ? 3 : 4} placeholder="Timelines, seniority, team structure, anything that helps us prepare." /> })}

      {/* honeypot: hidden from people and assistive tech */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Leave this empty
          <input tabIndex={-1} autoComplete="off" name="website_hp" value={data.website_hp} onChange={set("website_hp")} />
        </label>
      </div>

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[12px] text-ink-mute">We use these details only to respond to your enquiry.</p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="focus-ring inline-flex h-14 items-center justify-center gap-2 rounded-full bg-brand-700 px-7 font-display text-[13px] font-bold uppercase tracking-[0.08em] text-white shadow-[0_8px_24px_-10px_rgba(11,63,184,.6)] transition hover:bg-brand-800 disabled:opacity-70"
        >
          {status === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          {status === "sending" ? "Sending…" : submitLabel}
          {status !== "sending" && <ArrowRight className="h-4 w-4" />}
        </button>
      </div>
      {status === "error" && (
        <p role="alert" className="flex items-start gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-700 sm:col-span-2">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          {Object.keys(errors).length ? "Please check the highlighted fields." : "Something went wrong sending your enquiry. Please try again in a moment."}
        </p>
      )}
    </form>
  );
}
