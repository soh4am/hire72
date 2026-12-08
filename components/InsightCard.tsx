import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { InsightArt } from "./InsightArt";
import type { Insight } from "@/lib/insights";

export function InsightCard({ post, featured = false }: { post: Insight; featured?: boolean }) {
  return (
    <article className="group relative flex h-full flex-col">
      <InsightArt kind={post.art} className={`rounded-xl ${featured ? "aspect-[16/10]" : "aspect-[16/11]"}`} />
      <div className="flex flex-1 flex-col pt-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-700">{post.category}</p>
        <h3 className={`mt-3 font-display font-extrabold leading-tight tracking-tight text-navy ${featured ? "text-3xl sm:text-4xl" : "text-2xl"}`}>
          <Link href={`/insights/${post.slug}`} className="focus-ring rounded after:absolute after:inset-0 after:content-['']">
            {post.title}
          </Link>
        </h3>
        <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{post.excerpt}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-6 font-display text-[13px] font-bold uppercase tracking-[0.08em] text-brand-700">
          Read more
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
        </span>
      </div>
    </article>
  );
}
