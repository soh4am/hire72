import { insights } from "@/lib/insights";
import { InsightCard } from "../InsightCard";

/** All articles in a single flow, no filters. */
export function InsightsBrowser() {
  return (
    <div className="mt-10 grid gap-x-8 gap-y-14 border-t border-navy pt-12 md:grid-cols-2 lg:grid-cols-3">
      {insights.map((p) => (
        <InsightCard key={p.slug} post={p} />
      ))}
    </div>
  );
}
