import { Button } from "@/components/ui/Button";
import { bookingLink } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="container flex min-h-[70vh] flex-col items-start justify-center pt-[118px] lg:pt-[72px]">
      <p className="font-display text-[8rem] font-extrabold leading-none tracking-tightest text-brand-100">404</p>
      <h1 className="h-display mt-2 text-4xl sm:text-5xl">Page not found.</h1>
      <p className="lede mt-4">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button href="/">Back to home</Button>
        <Button {...bookingLink} variant="secondary">Book a Demo Call</Button>
      </div>
    </section>
  );
}
