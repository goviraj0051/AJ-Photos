import { Quote } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { testimonials } from "../../data/testimonials";
import SectionReveal from "../common/SectionReveal";

export default function TestimonialsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="testimonials-title"
      className="bg-surface px-6 py-20 sm:px-10 sm:py-28 lg:px-16 lg:py-36"
      id="testimonials"
    >
      <div className="mx-auto max-w-content">
        <SectionReveal className="mb-10 flex flex-col justify-between gap-6 border-b border-ink/10 pb-8 sm:mb-14 sm:flex-row sm:items-end lg:pb-10">
          <div>
            <p className="mb-4 text-[0.62rem] font-semibold uppercase tracking-editorial text-ink sm:text-xs">
              Kind words
            </p>
            <h2
              className="font-display text-5xl leading-[0.98] tracking-tight text-ink sm:text-6xl lg:text-7xl"
              id="testimonials-title"
            >
              Their stories,
              <br className="hidden sm:block" /> in their own words.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-muted sm:text-base sm:leading-8">
            Every celebration is personal. The words shared here should be,
            too.
          </p>
        </SectionReveal>

        <div className="grid gap-3 md:grid-cols-3 lg:gap-4">
          {testimonials.map((testimonial, index) => (
            <motion.article
              className="flex min-h-72 flex-col border border-ink/10 bg-paper/60 p-6 sm:p-8"
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
              key={testimonial.id}
              transition={{
                duration: shouldReduceMotion ? 0.01 : 0.6,
                delay: shouldReduceMotion ? 0 : index * 0.07,
              }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
            >
              <div className="flex items-center justify-between">
                <Quote
                  aria-hidden="true"
                  className="text-ink"
                  size={21}
                  strokeWidth={1.4}
                />
                <span className="text-[0.52rem] font-semibold uppercase tracking-[0.14em] text-muted">
                  Review placeholder
                </span>
              </div>
              <blockquote className="mt-7 flex-1 font-display text-2xl leading-snug text-ink sm:text-[1.7rem]">
                “{testimonial.quote}”
              </blockquote>
              <div className="mt-7 border-t border-ink/10 pt-4">
                <p className="text-[0.58rem] font-semibold uppercase tracking-editorial text-ink">
                  {testimonial.eventType}
                </p>
                <p className="mt-2 text-xs text-muted">
                  {testimonial.attribution}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
        <p className="mt-6 text-[0.6rem] leading-5 text-muted">
          Review cards are marked placeholders. Replace them with approved
          client feedback in{" "}
          <code className="font-sans text-ink/75">
            src/data/testimonials.ts
          </code>{" "}
          before publishing.
        </p>
      </div>
    </section>
  );
}
