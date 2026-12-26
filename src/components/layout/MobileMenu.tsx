import { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { navigationLinks } from "../../data/navigation";
import { siteConfig } from "../../data/siteConfig";
import MagneticButton from "../common/MagneticButton";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export default function MobileMenu({ open, onClose }: MobileMenuProps) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [onClose, open]);

  const duration = shouldReduceMotion ? 0.01 : 0.35;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          animate={{ opacity: 1 }}
          aria-label="Mobile navigation"
          aria-modal="true"
          className="fixed inset-0 z-[60] overflow-y-auto bg-paper/95 backdrop-blur-2xl lg:hidden"
          exit={{ opacity: 0 }}
          id="mobile-navigation"
          initial={{ opacity: 0 }}
          role="dialog"
          transition={{ duration, ease: [0.22, 1, 0.36, 1] }}
        >
          <nav
            aria-label="Mobile navigation links"
            className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-8 pb-12 pt-28"
          >
            <p className="mb-6 text-[0.65rem] font-semibold uppercase tracking-editorial text-ink">
              The studio
            </p>
            <div className="flex flex-col">
              {navigationLinks.map((link, index) => (
                <motion.a
                  animate={{ opacity: 1, x: 0 }}
                  className="group flex items-center justify-between border-b border-ink/10 py-3.5 font-display text-4xl text-ink transition-colors hover:text-ink sm:text-5xl"
                  href={link.href}
                  initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 18 }}
                  key={link.label}
                  onClick={onClose}
                  transition={{
                    duration,
                    delay: shouldReduceMotion ? 0 : 0.04 * index,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {link.label}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="text-ink opacity-0 transition-opacity group-hover:opacity-100"
                    size={21}
                  />
                </motion.a>
              ))}
            </div>

            <div className="mt-9 flex flex-col items-start gap-5">
              <MagneticButton
                className="min-w-44"
                href="#contact"
                onClick={onClose}
                variant="primary"
              >
                Book Shoot
              </MagneticButton>
              <p className="text-xs leading-6 text-muted">
                Weddings, celebrations, and stories worth keeping.
                {siteConfig.serviceAreas.length > 0 && (
                  <span> Based in {siteConfig.serviceAreas.join(", ")}.</span>
                )}
              </p>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
