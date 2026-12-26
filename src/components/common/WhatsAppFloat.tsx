import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "../../data/siteConfig";

export default function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    let frame = 0;

    const updateVisibility = () => {
      frame = 0;
      const heroBottom =
        document.getElementById("home")?.getBoundingClientRect().bottom ??
        window.innerHeight;
      setVisible(heroBottom <= 0);
    };

    const handleScroll = () => {
      if (frame === 0) {
        frame = window.requestAnimationFrame(updateVisibility);
      }
    };

    updateVisibility();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (frame !== 0) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  const number = siteConfig.whatsappNumber.replace(/\D/g, "");
  const message = encodeURIComponent(
    "Hello AJ Photo Shop, I'd like to ask about your photography and editing services.",
  );
  const href = number
    ? `https://wa.me/${number}?text=${message}`
    : `https://api.whatsapp.com/send?text=${message}`;

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          aria-label="Chat with AJ Photo Shop on WhatsApp"
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="fixed bottom-5 right-5 z-40 flex size-14 items-center justify-center rounded-full border border-ink/60 bg-ink text-paper shadow-lg shadow-black/40 transition-colors hover:bg-muted focus-visible:outline-none sm:bottom-7 sm:right-7"
          exit={{
            opacity: 0,
            scale: shouldReduceMotion ? 1 : 0.92,
            y: shouldReduceMotion ? 0 : 8,
          }}
          href={href}
          initial={{
            opacity: 0,
            scale: shouldReduceMotion ? 1 : 0.92,
            y: shouldReduceMotion ? 0 : 8,
          }}
          rel="noopener noreferrer"
          target="_blank"
          title="Chat with AJ Photo Shop on WhatsApp"
          transition={{ duration: shouldReduceMotion ? 0.01 : 0.24 }}
          whileHover={shouldReduceMotion ? undefined : { y: -3 }}
        >
          <MessageCircle aria-hidden="true" size={23} strokeWidth={1.7} />
        </motion.a>
      )}
    </AnimatePresence>
  );
}
