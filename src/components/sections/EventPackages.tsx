import { ArrowUpRight, Check, MessageCircle } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { eventPackages } from "../../data/packages";
import { siteConfig } from "../../data/siteConfig";
import MagneticButton from "../common/MagneticButton";
import SectionReveal from "../common/SectionReveal";

function getQuoteLink(packageName: string) {
  const message = `Hello AJ Photo Shop, I'd like a custom quote for the ${packageName} package.`;
  const text = encodeURIComponent(message);
  const number = siteConfig.whatsappNumber.replace(/\D/g, "");

  return number
    ? `https://wa.me/${number}?text=${text}`
    : `https://api.whatsapp.com/send?text=${text}`;
}

export default function EventPackages() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="packages-title"
      className="bg-paper px-6 py-20 sm:px-10 sm:py-28 lg:px-16 lg:py-36"
      id="packages"
    >
      <div className="mx-auto max-w-content">
        <SectionReveal className="mb-10 flex flex-col justify-between gap-6 border-b border-ink/10 pb-8 sm:mb-14 sm:flex-row sm:items-end lg:pb-10">
          <div>
            <p className="mb-4 text-[0.62rem] font-semibold uppercase tracking-editorial text-ink sm:text-xs">
              A starting point
            </p>
            <h2
              className="font-display text-5xl leading-[0.98] tracking-tight text-ink sm:text-6xl lg:text-7xl"
              id="packages-title"
            >
              Made for your
              <br className="hidden sm:block" /> kind of story.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-muted sm:text-base sm:leading-8">
            Every occasion is different. Share your date and plans for a
            transparent, custom quote—no one-size-fits-all pricing.
          </p>
        </SectionReveal>

        <div className="grid gap-3 lg:grid-cols-3 lg:gap-4">
          {eventPackages.map((eventPackage, index) => (
            <motion.article
              className={`relative flex flex-col border p-6 sm:p-8 ${
                eventPackage.featured
                  ? "border-ink/60 bg-surface shadow-soft-shadow"
                  : "border-ink/10 bg-surface/60"
              }`}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
              key={eventPackage.id}
              transition={{
                duration: shouldReduceMotion ? 0.01 : 0.65,
                delay: shouldReduceMotion ? 0 : index * 0.08,
              }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
            >
              <div className="flex items-start justify-between gap-2">
                <p className="max-w-[75%] text-[0.58rem] font-semibold uppercase tracking-editorial text-muted">
                  {eventPackage.idealFor}
                </p>
                {eventPackage.featured && (
                  <span className="shrink-0 pt-0.5 text-[0.55rem] font-semibold uppercase tracking-editorial text-ink">
                    Signature
                  </span>
                )}
              </div>
              <h3 className="mt-5 font-display text-3xl leading-tight text-ink sm:text-4xl">
                {eventPackage.name}
              </h3>
              <p className="mt-3 min-h-12 text-xs leading-6 text-muted sm:text-sm">
                {eventPackage.summary}
              </p>
              <div className="my-7 h-px bg-gradient-to-r from-ink/50 to-transparent" />
              <ul className="flex flex-1 flex-col gap-4">
                {eventPackage.deliverables.map((deliverable) => (
                  <li
                    className="flex items-start gap-3 text-xs leading-6 text-ink/80 sm:text-sm"
                    key={deliverable}
                  >
                    <Check
                      aria-hidden="true"
                      className="mt-1 shrink-0 text-ink"
                      size={15}
                    />
                    {deliverable}
                  </li>
                ))}
              </ul>
              <div className="mt-9">
                <MagneticButton
                  ariaLabel={`Get a custom quote for ${eventPackage.name}`}
                  className="w-full"
                  href={getQuoteLink(eventPackage.name)}
                  rel="noopener noreferrer"
                  target="_blank"
                  variant={eventPackage.featured ? "primary" : "outline"}
                >
                  <MessageCircle aria-hidden="true" size={15} />
                  Get Custom Quote
                  <ArrowUpRight aria-hidden="true" size={14} />
                </MagneticButton>
              </div>
            </motion.article>
          ))}
        </div>
        <p className="mt-6 text-center text-[0.6rem] leading-5 text-muted">
          Final scope, coverage, and delivery timing are confirmed with you
          before booking.
        </p>
      </div>
    </section>
  );
}
