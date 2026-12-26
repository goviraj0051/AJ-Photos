import { useRef } from "react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Clock3,
  Heart,
  Sparkles,
} from "lucide-react";
import {
  motion,
  type Variants,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { heroImages } from "../../data/heroImages";
import { siteConfig } from "../../data/siteConfig";
import MagneticButton from "../common/MagneticButton";
import SectionReveal from "../common/SectionReveal";

const headlineVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.15,
      staggerChildren: 0.13,
    },
  },
};

const lineVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const imageScale = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [1, 1] : [1, 1.14],
  );
  const smoothImageScale = useSpring(imageScale, {
    stiffness: 90,
    damping: 24,
    mass: 0.35,
  });

  const whatsappHref = siteConfig.whatsappNumber
    ? `https://wa.me/${siteConfig.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(
        "Hello AJ Photo Shop, I'd like to enquire about booking a shoot.",
      )}`
    : "#contact";

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate h-[100svh] min-h-[680px] overflow-hidden bg-paper"
      id="home"
      ref={heroRef}
    >
      <motion.div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ scale: smoothImageScale }}
      >
        <img
          alt=""
          className="gpu-accelerated h-full w-full object-cover object-[center_42%]"
          decoding="async"
          src={heroImages.wedding}
        />
      </motion.div>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-paper/90 via-paper/55 to-paper/15"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-paper via-paper/5 to-paper/25"
      />

      <motion.figure
        animate={{ opacity: 1, y: 0 }}
        className="absolute right-[8%] top-[27%] hidden w-48 border border-ink/20 bg-paper/30 p-2 shadow-2xl shadow-black/30 xl:block 2xl:w-56"
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
        transition={{
          duration: shouldReduceMotion ? 0.01 : 0.9,
          delay: shouldReduceMotion ? 0 : 0.55,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <img
          alt="Guests celebrating together at an event"
          className="aspect-[3/4] w-full object-cover"
          decoding="async"
          loading="lazy"
          src={heroImages.event}
        />
        <figcaption className="bg-paper/85 px-2 pb-1 pt-3 text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-ink">
          The joy between moments
        </figcaption>
      </motion.figure>

      <div className="relative z-10 mx-auto flex h-full max-w-content flex-col px-6 pb-8 pt-32 sm:px-10 sm:pb-10 lg:px-16 lg:pb-12">
        <div className="mt-auto max-w-4xl pb-12 sm:pb-16 lg:pb-20">
          <motion.p
            animate={{ opacity: 1, y: 0 }}
            className="mb-5 flex items-center gap-3 text-[0.6rem] font-semibold uppercase tracking-editorial text-ink sm:mb-7 sm:text-xs"
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
            transition={{
              duration: shouldReduceMotion ? 0.01 : 0.7,
              delay: shouldReduceMotion ? 0 : 0.08,
            }}
          >
            <span aria-hidden="true" className="h-px w-8 bg-ink" />
            Photography · Events · Fine Art Editing
          </motion.p>

          <motion.h1
            animate="visible"
            className="font-display text-[3.4rem] font-medium leading-[0.91] tracking-[-0.045em] text-ink sm:text-7xl md:text-8xl lg:text-[6.5rem] xl:text-8xl"
            id="hero-title"
            initial={shouldReduceMotion ? false : "hidden"}
            variants={headlineVariants}
          >
            <motion.span className="block" variants={lineVariants}>
              For the feeling,
            </motion.span>
            <motion.span
              className="mt-1 block italic text-ink sm:mt-2"
              variants={lineVariants}
            >
              and everything around it.
            </motion.span>
          </motion.h1>

          <motion.p
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 max-w-2xl text-xs leading-6 text-ink/80 sm:mt-8 sm:text-sm sm:leading-7 lg:text-base"
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
            transition={{
              duration: shouldReduceMotion ? 0.01 : 0.75,
              delay: shouldReduceMotion ? 0 : 0.48,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            Wedding stories, cultural celebrations, and every kind of gathering
            — captured with care and finished with professional photo editing.
          </motion.p>

          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="mt-7 flex flex-wrap items-center gap-3 sm:mt-9 sm:gap-4"
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
            transition={{
              duration: shouldReduceMotion ? 0.01 : 0.75,
              delay: shouldReduceMotion ? 0 : 0.62,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <MagneticButton href="#portfolio" variant="primary">
              Explore Portfolio
              <ArrowDownRight aria-hidden="true" size={16} />
            </MagneticButton>
            <MagneticButton
              href={whatsappHref}
              rel={whatsappHref.startsWith("https://") ? "noopener noreferrer" : undefined}
              target={whatsappHref.startsWith("https://") ? "_blank" : undefined}
              variant="outline"
            >
              Book on WhatsApp
              <ArrowUpRight aria-hidden="true" size={15} />
            </MagneticButton>
          </motion.div>
        </div>

        <SectionReveal
          className="grid grid-cols-2 items-end gap-x-5 gap-y-5 border-t border-ink/20 pt-5 sm:grid-cols-3 sm:gap-8 sm:pt-6 lg:max-w-4xl"
          delay={0.15}
          direction="up"
        >
          <div className="flex items-start gap-3">
            <Heart aria-hidden="true" className="mt-0.5 shrink-0 text-ink" size={17} />
            <div>
              <p className="text-[0.58rem] font-semibold uppercase tracking-[0.13em] text-ink sm:text-[0.65rem]">
                Weddings covered
              </p>
              <p className="mt-1 text-[0.6rem] text-muted sm:text-xs">
                Intimate to full-day stories
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Clock3 aria-hidden="true" className="mt-0.5 shrink-0 text-ink" size={17} />
            <div>
              <p className="text-[0.58rem] font-semibold uppercase tracking-[0.13em] text-ink sm:text-[0.65rem]">
                Editing turnaround
              </p>
              <p className="mt-1 text-[0.6rem] text-muted sm:text-xs">
                Timed to your project
              </p>
            </div>
          </div>
          <div className="col-span-2 flex items-start gap-3 sm:col-span-1">
            <Sparkles aria-hidden="true" className="mt-0.5 shrink-0 text-ink" size={17} />
            <div>
              <p className="text-[0.58rem] font-semibold uppercase tracking-[0.13em] text-ink sm:text-[0.65rem]">
                Event coverage
              </p>
              <p className="mt-1 text-[0.6rem] text-muted sm:text-xs">
                Celebrations of every kind
              </p>
            </div>
          </div>
        </SectionReveal>

        <div className="absolute bottom-10 right-6 hidden items-center gap-3 text-[0.58rem] font-medium uppercase tracking-[0.18em] text-ink/65 lg:flex lg:right-12">
          <span>Scroll to discover</span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/25">
            <ArrowDown aria-hidden="true" className="animate-bounce" size={14} />
          </span>
        </div>
      </div>
    </section>
  );
}
