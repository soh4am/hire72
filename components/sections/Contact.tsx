import { CalendarClock, Mail, Clock } from "lucide-react";
import Link from "next/link";
import { Reveal } from "../ui/Reveal";
import { EnquiryForm } from "../EnquiryForm";
import { bookingUrl, site } from "@/lib/site";

export function Contact() {
  return (
    <section id="contact" className="relative bg-mist py-24 sm:py-32">
      <div className="container grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow">Contact</p>
          <h2 className="h-section mt-5">Let&apos;s build your <span className="text-brand-700">team.</span></h2>
          <p className="lede mt-6">
            Tell us what you&apos;re building and the talent you&apos;re looking for. Our team will get in touch to discuss how we can
            support your hiring requirements.
          </p>

          <ul className="mt-10 space-y-5">
            <li className="flex gap-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-brand-700 ring-1 ring-line"><CalendarClock className="h-5 w-5" aria-hidden /></span>
              <div>
                <p className="font-display font-bold text-navy">Prefer to talk it through?</p>
                <Link href={bookingUrl} className="focus-ring rounded text-[15px] font-semibold text-brand-700 hover:text-brand-900">Choose a time for a demo call →</Link>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-brand-700 ring-1 ring-line"><Clock className="h-5 w-5" aria-hidden /></span>
              <div>
                <p className="font-display font-bold text-navy">Shortlists in 72 hours</p>
                <p className="text-[15px] text-ink-soft">For eligible mandates, once we have a complete role brief.</p>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-brand-700 ring-1 ring-line"><Mail className="h-5 w-5" aria-hidden /></span>
              <div>
                <p className="font-display font-bold text-navy">Email</p>
                <p className="text-[15px] text-ink-soft">
                  {site.contact.email ? <a className="hover:text-brand-700" href={`mailto:${site.contact.email}`}>{site.contact.email}</a> : "To be confirmed"}
                </p>
              </div>
            </li>
          </ul>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-7">
          <EnquiryForm submitLabel="Submit Enquiry" />
        </Reveal>
      </div>
    </section>
  );
}
