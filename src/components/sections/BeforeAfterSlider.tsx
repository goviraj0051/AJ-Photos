import { useRef, useState } from "react";
import { ArrowLeftRight, Sparkles } from "lucide-react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { editingComparison } from "../../data/portfolio";
import SectionReveal from "../common/SectionReveal";

export default function BeforeAfterSlider() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const [position, setPosition] = useState(50);
  const shouldReduceMotion = useReducedMotion();
  const rawPosition = useMotionValue(50);
  const smoothPosition = useSpring(rawPosition, {
    stiffness: 220,
    damping: 30,
    mass: 0.35,
  });
  const displayedPosition = shouldReduceMotion ? rawPosition : smoothPosition;
  const editedClip = useTransform(
    displayedPosition,
    (value) => `inset(0 ${100 - value}% 0 0)`,
  );
  const dividerPosition = useTransform(
    displayedPosition,
    (value) => `${value}%`,
  );

  const updatePosition = (clientX: number) => {
    const bounds = sliderRef.current?.getBoundingClientRect();
    if (!bounds || bounds.width === 0) {
      return;
    }

    const nextPosition = Math.max(
      0,
      Math.min(100, ((clientX - bounds.left) / bounds.width) * 100),
    );
    setPosition(nextPosition);
    rawPosition.set(nextPosition);
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    draggingRef.current = true;
    updatePosition(event.clientX);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (draggingRef.current) {
      updatePosition(event.clientX);
    }
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    let nextPosition = position;

    switch (event.key) {
      case "ArrowLeft":
      case "ArrowDown":
        nextPosition -= event.shiftKey ? 10 : 2;
        break;
      case "ArrowRight":
      case "ArrowUp":
        nextPosition += event.shiftKey ? 10 : 2;
        break;
      case "Home":
        nextPosition = 0;
        break;
      case "End":
        nextPosition = 100;
        break;
      default:
        return;
    }

    event.preventDefault();
    const clampedPosition = Math.max(0, Math.min(100, nextPosition));
    setPosition(clampedPosition);
    rawPosition.set(clampedPosition);
  };

  return (
    <section
      aria-labelledby="editing-title"
      className="bg-surface px-6 py-20 sm:px-10 sm:py-28 lg:px-16 lg:py-36"
      id="editing"
    >
      <div className="mx-auto grid max-w-content items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <SectionReveal>
          <p className="mb-4 text-[0.62rem] font-semibold uppercase tracking-editorial text-ink sm:text-xs">
            The finishing touch
          </p>
          <h2
            className="font-display text-5xl leading-[0.98] tracking-tight text-ink sm:text-6xl lg:text-7xl"
            id="editing-title"
          >
            A little more
            <br />
            <span className="italic text-ink">light, depth, feeling.</span>
          </h2>
          <p className="mt-6 max-w-lg text-sm leading-7 text-muted sm:text-base sm:leading-8">
            Careful retouching and a cohesive color grade refine each frame
            without taking away what made the moment real.
          </p>
          <div className="mt-7 flex items-center gap-3 text-xs text-ink/75">
            <Sparkles aria-hidden="true" className="text-ink" size={17} />
            <span>High-end retouching · Color grading · Album-ready finish</span>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.12} direction="right">
          <div className="border border-ink/10 bg-paper p-2 sm:p-3">
            <div
              aria-label="Drag to compare the original image with the edited preview"
              aria-orientation="horizontal"
              aria-valuemax={100}
              aria-valuemin={0}
              aria-valuenow={Math.round(position)}
              aria-valuetext={`${Math.round(position)} percent of edited preview visible`}
              className={`relative aspect-[4/3] cursor-ew-resize select-none overflow-hidden touch-none ${
                shouldReduceMotion ? "" : "transition-shadow focus-visible:shadow-soft-shadow"
              }`}
              onKeyDown={handleKeyDown}
              onPointerCancel={handlePointerUp}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              ref={sliderRef}
              role="slider"
              tabIndex={0}
            >
              <img
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
                decoding="async"
                draggable={false}
                loading="lazy"
                src={editingComparison.image}
                style={{ filter: editingComparison.originalFilter }}
              />
              <motion.div
                aria-hidden="true"
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: editedClip }}
              >
                <img
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover"
                  decoding="async"
                  draggable={false}
                  loading="lazy"
                  src={editingComparison.image}
                  style={{ filter: editingComparison.editedFilter }}
                />
              </motion.div>

              <span className="absolute left-4 top-4 z-10 border border-ink/30 bg-paper/70 px-3 py-2 text-[0.58rem] font-semibold uppercase tracking-editorial text-ink backdrop-blur-sm sm:left-5 sm:top-5">
                Original
              </span>
              <span className="absolute right-4 top-4 z-10 border border-ink/50 bg-paper/70 px-3 py-2 text-[0.58rem] font-semibold uppercase tracking-editorial text-ink backdrop-blur-sm sm:right-5 sm:top-5">
                Edited
              </span>

              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 top-0 z-20 w-px bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.4)]"
                style={{ left: dividerPosition }}
              >
                <span className="absolute left-1/2 top-1/2 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ink/80 bg-paper/95 text-ink shadow-lg">
                  <ArrowLeftRight aria-hidden="true" size={16} />
                </span>
              </motion.div>
            </div>
            <div className="flex flex-col gap-1 px-1 pb-1 pt-3 text-[0.55rem] uppercase tracking-[0.14em] text-muted sm:flex-row sm:items-center sm:justify-between sm:px-2 sm:text-[0.6rem]">
              <span>Drag · Touch · Use arrow keys</span>
              <span className="sm:max-w-[65%] sm:text-right">
                {editingComparison.note}
              </span>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
