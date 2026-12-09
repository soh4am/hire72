import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { insights, getInsight } from "@/lib/insights";
import { InsightArt } from "@/components/InsightArt";
import { InsightCard } from "@/components/InsightCard";
import { Button } from "@/components/ui/Button";
import { bookingLink } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return insights.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const post = getInsight((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/insights/${post.slug}` },
    openGraph: { type: "article", title: post.title, description: post.excerpt },
  };
}

export default async function InsightPage({ params }: Params) {
  const post = getInsight((await params).slug);
  if (!post) notFound();
  const others = insights.filter((i) => i.slug !== post.slug);
  const more = [...others.filter((i) => i.category === post.category), ...others.filter((i) => i.category !== post.category)].slice(0, 3);

  return (
    <article className="pt-[118px] lg:pt-[72px]">
      <header className="container max-w-4xl pb-10 pt-12 sm:pt-16">
        <Link href="/insights" className="focus-ring inline-flex items-center gap-1.5 rounded text-sm font-semibold text-ink-mute hover:text-brand-700">
          <ArrowLeft className="h-4 w-4" aria-hidden /> All insights
        </Link>
        <p className="mt-10 text-[12px] font-bold uppercase tracking-[0.18em] text-brand-700">{post.category}</p>
        <h1 className="h-display mt-4 text-5xl normal-case sm:text-6xl">{post.title}</h1>
        <p className="lede mt-6 text-xl">{post.excerpt}</p>
      </header>
      <div className="container max-w-5xl">
        <InsightArt kind={post.art} className="aspect-[21/9] rounded-2xl" />
      </div>
      <div className="container max-w-3xl py-16">
        {post.sections.map((s) => (
          <section key={s.heading} className="mt-12 first:mt-0">
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-navy">{s.heading}</h2>
            {s.body.map((p, i) => (
              <p key={i} className="mt-4 text-[17px] leading-[1.75] text-ink-soft">{p}</p>
            ))}
          </section>
        ))}
        <div className="mt-16 rounded-2xl bg-brand-700 p-8 text-white sm:p-10">
          <p className="font-display text-2xl font-extrabold tracking-tight">Ready to build your team in India?</p>
          <p className="mt-2 text-white/80">Curated shortlists in 72 hours for eligible mandates.</p>
          <Button {...bookingLink} variant="white" className="mt-6">Book a Demo Call</Button>
        </div>
      </div>
      <aside className="border-t border-line bg-mist py-16" aria-label="More insights">
        <div className="container">
          <p className="eyebrow">Keep reading</p>
          <div className="mt-8 grid gap-10 md:grid-cols-3">
            {more.map((p) => <InsightCard key={p.slug} post={p} />)}
          </div>
        </div>
      </aside>
    </article>
  );
}
