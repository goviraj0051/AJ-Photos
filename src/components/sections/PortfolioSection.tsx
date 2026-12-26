import { useCallback, useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { portfolio } from "../../data/portfolio";
import LightboxModal from "../common/LightboxModal";
import SectionReveal from "../common/SectionReveal";

const categories = [
  "All",
  "Weddings",
  "Receptions",
  "Events",
  "Photo Editing",
] as const;

type FilterCategory = (typeof categories)[number];

const aspectClasses = {
  portrait: "aspect-[4/5]",
  landscape: "aspect-[3/2]",
  square: "aspect-square",
} as const;

export default function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const visibleItems = useMemo(
    () =>
      activeCategory === "All"
        ? portfolio
        : portfolio.filter((item) => item.category === activeCategory),
    [activeCategory],
  );

  const closeLightbox = useCallback(() => setActiveIndex(null), []);
  const showPrevious = useCallback(() => {
    setActiveIndex((current) =>
      current === null
        ? current
        : (current - 1 + visibleItems.length) % visibleItems.length,
    );
  }, [visibleItems.length]);
  const showNext = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? current : (current + 1) % visibleItems.length,
    );
  }, [visibleItems.length]);

  const selectCategory = (category: FilterCategory) => {
    setActiveCategory(category);
    setActiveIndex(null);
  };

  return (
    <section
      aria-labelledby="portfolio-title"
      className="bg-paper px-6 py-20 sm:px-10 sm:py-28 lg:px-16 lg:py-36"
      id="portfolio"
    >
      <div className="mx-auto max-w-content">
        <SectionReveal className="mb-9 flex flex-col justify-between gap-6 border-b border-ink/10 pb-8 sm:mb-12 sm:flex-row sm:items-end lg:pb-10">
          <div>
            <p className="mb-4 text-[0.62rem] font-semibold uppercase tracking-editorial text-ink sm:text-xs">
              Selected stories
            </p>
            <h2
              className="font-display text-5xl leading-[0.98] tracking-tight text-ink sm:text-6xl lg:text-7xl"
              id="portfolio-title"
            >
              Moments, in their
              <br className="hidden sm:block" /> own light.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-muted sm:text-base sm:leading-8">
            A glimpse across weddings, celebrations, and the craft of a
            considered finish.
          </p>
        </SectionReveal>

        <div
          aria-label="Filter portfolio by category"
          className="mb-8 flex gap-2 overflow-x-auto pb-2"
          role="group"
        >
          {categories.map((category) => {
            const isActive = category === activeCategory;

            return (
              <motion.button
                aria-pressed={isActive}
                className={`relative shrink-0 px-4 py-3 text-[0.58rem] font-semibold uppercase tracking-[0.12em] transition-colors sm:px-5 sm:text-[0.63rem] ${
                  isActive ? "text-paper" : "text-muted hover:text-ink"
                }`}
                key={category}
                layout
                onClick={() => selectCategory(category)}
                type="button"
              >
                {isActive && (
                  <motion.span
                    className="absolute inset-0 bg-ink"
                    layoutId="portfolio-filter"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0.01 }
                        : { type: "spring", stiffness: 360, damping: 30 }
                    }
                  />
                )}
                <span className="relative z-10">{category}</span>
              </motion.button>
            );
          })}
        </div>

        <motion.div
          className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4"
          layout
        >
          <AnimatePresence initial={false} mode="popLayout">
            {visibleItems.map((item, index) => (
              <motion.article
                className="group"
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 18, clipPath: "inset(8% 0 0 0)" }
                }
                key={item.id}
                layout
                transition={{
                  layout: shouldReduceMotion
                    ? { duration: 0.01 }
                    : { type: "spring", stiffness: 340, damping: 32 },
                  opacity: { duration: shouldReduceMotion ? 0.01 : 0.3 },
                  y: { duration: shouldReduceMotion ? 0.01 : 0.45 },
                  clipPath: { duration: shouldReduceMotion ? 0.01 : 0.5 },
                }}
                whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0 0 0)" }}
                viewport={{ once: true, amount: 0.12 }}
                exit={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.97 }}
              >
                <button
                  aria-haspopup="dialog"
                  aria-label={`View ${item.title}, ${item.category}`}
                  className="relative block w-full overflow-hidden text-left focus-visible:outline-none"
                  onClick={() => setActiveIndex(index)}
                  type="button"
                >
                  <img
                    alt={item.alt}
                    className={`${aspectClasses[item.aspect]} w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]`}
                    decoding="async"
                    loading="lazy"
                    src={item.image}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-paper/90 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 sm:p-5">
                    <span>
                      <span className="mb-1 block text-[0.55rem] font-semibold uppercase tracking-editorial text-ink">
                        {item.category}
                      </span>
                      <span className="font-display text-2xl text-ink sm:text-3xl">
                        {item.title}
                      </span>
                    </span>
                    <span className="mb-1 flex size-9 shrink-0 items-center justify-center border border-ink/40 text-ink transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
                      <ArrowUpRight aria-hidden="true" size={17} />
                    </span>
                  </span>
                </button>
                <p className="mt-3 text-[0.62rem] text-muted">{item.description}</p>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="mt-7 text-[0.6rem] leading-5 text-muted">
          Swap-ready photography placeholders are shown here; replace them with
          AJ Photo Shop’s own work in{" "}
          <code className="font-sans text-ink/75">src/data/portfolio.ts</code>.
        </p>
      </div>

      <LightboxModal
        activeIndex={activeIndex}
        items={visibleItems}
        onClose={closeLightbox}
        onNext={showNext}
        onPrevious={showPrevious}
      />
    </section>
  );
}
