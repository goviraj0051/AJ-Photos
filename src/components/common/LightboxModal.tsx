import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { PortfolioItem } from "../../data/portfolio";

interface LightboxModalProps {
  activeIndex: number | null;
  items: PortfolioItem[];
  onClose: () => void;
  onNext: () => void;
  onPrevious: () => void;
}

export default function LightboxModal({
  activeIndex,
  items,
  onClose,
  onNext,
  onPrevious,
}: LightboxModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const actionsRef = useRef({ onClose, onNext, onPrevious });
  const shouldReduceMotion = useReducedMotion();
  const item =
    activeIndex === null ? null : (items[activeIndex] ?? null);
  const isOpen = item !== null;

  actionsRef.current = { onClose, onNext, onPrevious };

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const previouslyFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    document.body.style.overflow = "hidden";
    const focusFrame = window.requestAnimationFrame(() =>
      closeButtonRef.current?.focus(),
    );

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        actionsRef.current.onClose();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        actionsRef.current.onPrevious();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        actionsRef.current.onNext();
      } else if (event.key === "Tab") {
        const focusableElements =
          dialogRef.current?.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
          );
        if (!focusableElements?.length) {
          return;
        }

        const first = focusableElements[0];
        const last = focusableElements[focusableElements.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      if (previouslyFocused?.isConnected) {
        previouslyFocused.focus();
      }
    };
  }, [isOpen]);

  const duration = shouldReduceMotion ? 0.01 : 0.28;

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          animate={{ opacity: 1 }}
          aria-labelledby="lightbox-title"
          aria-modal="true"
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-paper/95 p-4 backdrop-blur-xl sm:p-8"
          exit={{ opacity: 0 }}
          initial={{ opacity: 0 }}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              actionsRef.current.onClose();
            }
          }}
          ref={dialogRef}
          role="dialog"
          transition={{ duration, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative my-auto w-full max-w-6xl">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-[0.58rem] font-semibold uppercase tracking-editorial text-ink">
                {item.category} · {String((activeIndex ?? 0) + 1).padStart(2, "0")} /{" "}
                {String(items.length).padStart(2, "0")}
              </p>
              <button
                aria-label="Close image viewer"
                className="flex size-11 items-center justify-center border border-ink/20 text-ink transition-colors hover:border-ink hover:text-ink focus-visible:outline-none"
                onClick={() => actionsRef.current.onClose()}
                ref={closeButtonRef}
                type="button"
              >
                <X aria-hidden="true" size={19} />
              </button>
            </div>

            <div className="relative flex min-h-[40vh] items-center justify-center overflow-hidden border border-ink/10 bg-black/30">
              <AnimatePresence initial={false} mode="wait">
                <motion.img
                  alt={item.alt}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  className="max-h-[70vh] w-full object-contain"
                  exit={{
                    opacity: 0,
                    x: shouldReduceMotion ? 0 : -12,
                    scale: shouldReduceMotion ? 1 : 0.99,
                  }}
                  initial={{
                    opacity: 0,
                    x: shouldReduceMotion ? 0 : 12,
                    scale: shouldReduceMotion ? 1 : 0.99,
                  }}
                  key={item.id}
                  src={item.image}
                  transition={{ duration, ease: [0.22, 1, 0.36, 1] }}
                />
              </AnimatePresence>

              <button
                aria-label="Previous image"
                className="absolute left-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center border border-ink/30 bg-paper/70 text-ink backdrop-blur-sm transition-colors hover:border-ink hover:text-ink sm:left-5 sm:size-12"
                onClick={() => actionsRef.current.onPrevious()}
                type="button"
              >
                <ArrowLeft aria-hidden="true" size={18} />
              </button>
              <button
                aria-label="Next image"
                className="absolute right-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center border border-ink/30 bg-paper/70 text-ink backdrop-blur-sm transition-colors hover:border-ink hover:text-ink sm:right-5 sm:size-12"
                onClick={() => actionsRef.current.onNext()}
                type="button"
              >
                <ArrowRight aria-hidden="true" size={18} />
              </button>
            </div>

            <div className="mt-5 flex flex-col justify-between gap-3 border-t border-ink/10 pt-4 sm:flex-row sm:items-end">
              <div>
                <h2
                  className="font-display text-3xl leading-tight text-ink sm:text-4xl"
                  id="lightbox-title"
                >
                  {item.title}
                </h2>
                <p className="mt-1 text-xs leading-6 text-muted">
                  {item.description}
                </p>
              </div>
              <p className="text-[0.58rem] uppercase tracking-[0.12em] text-muted">
                Use ← → to browse · Esc to close
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
