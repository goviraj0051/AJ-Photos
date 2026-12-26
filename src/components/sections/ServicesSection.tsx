import {
  BookOpen,
  Camera,
  Film,
  Heart,
  SlidersHorizontal,
  Sparkles,
  WandSparkles,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { services, type ServiceIconName } from "../../data/services";
import SectionReveal from "../common/SectionReveal";

const serviceIcons: Record<ServiceIconName, LucideIcon> = {
  heart: Heart,
  film: Film,
  sparkles: Sparkles,
  wand: WandSparkles,
  sliders: SlidersHorizontal,
  album: BookOpen,
};

export default function ServicesSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="services-title"
      className="bg-paper px-6 py-20 sm:px-10 sm:py-28 lg:px-16 lg:py-36"
      id="services"
    >
      <div className="mx-auto max-w-content">
        <SectionReveal className="mb-10 flex flex-col justify-between gap-6 border-b border-ink/10 pb-8 sm:mb-14 sm:flex-row sm:items-end lg:pb-10">
          <div>
            <p className="mb-4 text-[0.62rem] font-semibold uppercase tracking-editorial text-ink sm:text-xs">
              What we do
            </p>
            <h2
              className="max-w-2xl font-display text-5xl leading-[0.98] tracking-tight text-ink sm:text-6xl lg:text-7xl"
              id="services-title"
            >
              From first frame
              <br className="hidden sm:block" /> to final finish.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-muted sm:text-base sm:leading-8">
            Thoughtful photography and considered post-production, brought
            together to tell your story from beginning to end.
          </p>
        </SectionReveal>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
          {services.map((service, index) => {
            const Icon = serviceIcons[service.icon];

            return (
              <motion.article
                className={`group relative isolate flex min-h-64 flex-col overflow-hidden border border-ink/[0.09] bg-surface p-6 transition-colors duration-500 hover:border-ink/40 sm:p-8 ${
                  service.featured ? "sm:col-span-2 lg:min-h-80" : ""
                }`}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
                key={service.id}
                transition={{
                  duration: shouldReduceMotion ? 0.01 : 0.6,
                  delay: shouldReduceMotion ? 0 : index * 0.06,
                }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-20 -z-10 size-56 rounded-full bg-ink/0 blur-3xl transition-colors duration-700 group-hover:bg-ink/[0.08]"
                />
                <div className="flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center border border-ink/30 text-ink">
                    <Icon aria-hidden="true" size={20} strokeWidth={1.5} />
                  </span>
                  <span className="text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-muted">
                    {service.category}
                  </span>
                </div>

                <div className="mt-auto pt-10">
                  <h3 className="font-display text-3xl leading-tight text-ink sm:text-4xl">
                    {service.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-xs leading-6 text-muted sm:text-sm sm:leading-7">
                    {service.description}
                  </p>
                  <ul
                    aria-label={`${service.title} deliverables`}
                    className="mt-5 flex flex-wrap gap-2"
                  >
                    {service.tags.map((tag) => (
                      <li
                        className="border border-ink/10 px-2.5 py-1.5 text-[0.55rem] font-medium uppercase tracking-[0.1em] text-ink/75 sm:text-[0.6rem]"
                        key={tag}
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-8 flex items-center gap-3 text-[0.6rem] leading-5 text-muted sm:text-xs">
          <Camera aria-hidden="true" className="shrink-0 text-ink" size={16} />
          <span>Coverage is scoped to your occasion, schedule, and creative brief.</span>
        </div>
      </div>
    </section>
  );
}
