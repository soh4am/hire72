import { Counter } from "../ui/Counter";
import { Reveal } from "../ui/Reveal";
import { impact, hubs } from "@/lib/content";


/** "Hire72 at a glance": verified headline numbers as an infographic band. */
export function AtAGlance() {
  const items = [
    { n: impact.mandates, label: "Startup mandates completed" },
    { n: impact.hires, label: "Total hires" },
    { n: 72, label: "Hours to an initial shortlist*" },
    { n: hubs.length, label: "Indian talent hubs" },
    { n: 4, label: "Markets: US, UK, Middle East, India" },
  ];
  const max = Math.max(...items.map((i) => i.n));
  return (
    <Reveal className="overflow-hidden rounded-2xl bg-brand-900 text-white">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {items.map((it, i) => (
          <div key={it.label} className={`relative flex flex-col justify-end p-6 sm:p-7 ${i ? "border-l border-white/10" : ""} ${i >= 2 ? "border-t border-white/10 md:border-t-0" : ""} ${i >= 3 ? "md:border-t lg:border-t-0" : ""}`}>
            {/* tiny relative-scale bar: purely decorative, value is printed */}
            <span aria-hidden className="mb-5 block h-1 rounded-full bg-white/10">
              <span className="block h-full rounded-full bg-brand-400" style={{ width: `${Math.max(8, (Math.log(it.n + 1) / Math.log(max + 1)) * 100)}%` }} />
            </span>
            <p className="font-display text-5xl font-extrabold leading-none tracking-[-0.05em]">
              <Counter to={it.n} />
            </p>
            <p className="mt-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-white/65">{it.label}</p>
          </div>
        ))}
      </div>
      <p className="border-t border-white/10 px-6 py-3 text-[11.5px] text-white/50 sm:px-7">*For eligible mandates after a complete role brief.</p>
    </Reveal>
  );
}
