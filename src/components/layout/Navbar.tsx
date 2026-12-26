import { useCallback, useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navigationLinks } from "../../data/navigation";
import MagneticButton from "../common/MagneticButton";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 24);

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateScrollState);
    };
  }, []);

  const closeMobileMenu = useCallback(() => {
    setMobileOpen(false);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled || mobileOpen
            ? "border-ink/10 bg-paper/80 shadow-lg shadow-black/10 backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[5.25rem] max-w-content items-center justify-between px-5 sm:px-8 lg:h-24 lg:px-12">
          <a
            aria-label="AJ Photo Shop home"
            className="group flex shrink-0 items-center gap-3"
            href="#home"
          >
            <span className="font-display text-3xl font-semibold tracking-tight text-ink">
              AJ<span className="text-ink">.</span>
            </span>
            <span className="hidden border-l border-ink/20 pl-3 font-sans text-[0.58rem] font-semibold uppercase leading-relaxed tracking-[0.15em] text-ink/75 sm:block">
              AJ Photo
              <br />
              Shop
            </span>
          </a>

          <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex xl:gap-8">
            {navigationLinks.map((link) => (
              <a className="nav-link" href={link.href} key={link.label}>
                {link.label}
              </a>
            ))}
          </nav>

          <MagneticButton
            className="hidden lg:inline-flex"
            href="#contact"
            variant="primary"
          >
            Book Shoot
          </MagneticButton>

          <button
            aria-controls="mobile-navigation"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="relative z-[70] flex size-11 items-center justify-center border border-ink/20 text-ink transition-colors hover:border-ink hover:text-ink focus-visible:outline-none lg:hidden"
            onClick={() => setMobileOpen((open) => !open)}
            type="button"
          >
            {mobileOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
          </button>
        </div>
      </header>

      <MobileMenu open={mobileOpen} onClose={closeMobileMenu} />
    </>
  );
}
