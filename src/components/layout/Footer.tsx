import {
  ArrowUpRight,
  Camera,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { navigationLinks } from "../../data/navigation";
import { services } from "../../data/services";
import { siteConfig } from "../../data/siteConfig";

export default function Footer() {
  const phoneHref = siteConfig.phone
    ? `tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`
    : undefined;
  const whatsAppNumber = siteConfig.whatsappNumber.replace(/\D/g, "");
  const whatsAppHref = whatsAppNumber
    ? `https://wa.me/${whatsAppNumber}`
    : undefined;

  return (
    <footer
      className="border-t border-ink/10 bg-paper px-6 pb-7 pt-14 sm:px-10 sm:pt-16 lg:px-16"
      id="contact"
    >
      <div className="mx-auto max-w-content">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_1fr_1.15fr] lg:gap-12">
          <div>
            <a
              aria-label={`${siteConfig.studioName} home`}
              className="inline-flex items-baseline font-display text-3xl font-semibold tracking-tight text-ink"
              href="#home"
            >
              AJ<span className="text-ink">.</span>
              <span className="ml-2 text-lg font-medium">Photo Shop</span>
            </a>
            <p className="mt-4 max-w-xs text-xs leading-6 text-muted">
              {siteConfig.tagline} Photography, event coverage, and thoughtful
              image finishing.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="mb-5 text-[0.58rem] font-semibold uppercase tracking-editorial text-ink">
              Explore
            </h2>
            <ul className="space-y-3">
              {navigationLinks.map((link) => (
                <li key={link.label}>
                  <a
                    className="text-xs text-muted transition-colors hover:text-ink"
                    href={link.href}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="mb-5 text-[0.58rem] font-semibold uppercase tracking-editorial text-ink">
              Services
            </h2>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.id}>
                  <a
                    className="text-xs text-muted transition-colors hover:text-ink"
                    href={
                      service.category === "Photography"
                        ? "#services"
                        : "#editing"
                    }
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-5 text-[0.58rem] font-semibold uppercase tracking-editorial text-ink">
              Find the studio
            </h2>
            <ul className="space-y-4">
              {siteConfig.phone && (
                <li>
                  <a
                    className="inline-flex items-start gap-2.5 text-xs text-muted transition-colors hover:text-ink"
                    href={phoneHref}
                  >
                    <Phone
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-ink"
                      size={14}
                    />
                    {siteConfig.phone}
                  </a>
                </li>
              )}
              {siteConfig.email && (
                <li>
                  <a
                    className="inline-flex items-start gap-2.5 break-all text-xs text-muted transition-colors hover:text-ink"
                    href={`mailto:${siteConfig.email}`}
                  >
                    <Mail
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-ink"
                      size={14}
                    />
                    {siteConfig.email}
                  </a>
                </li>
              )}
              {siteConfig.studioAddress && (
                <li className="flex items-start gap-2.5 text-xs leading-5 text-muted">
                  <MapPin
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-ink"
                    size={14}
                  />
                  {siteConfig.studioAddress}
                </li>
              )}
              {siteConfig.serviceAreas.length > 0 && (
                <li className="text-xs leading-5 text-muted">
                  Serving {siteConfig.serviceAreas.join(" · ")}
                </li>
              )}
              {!siteConfig.phone &&
                !siteConfig.email &&
                !siteConfig.studioAddress && (
                  <li className="max-w-xs text-xs leading-5 text-muted">
                    Contact details are being updated.
                  </li>
                )}
              {siteConfig.instagramUrl && (
                <li>
                  <a
                    className="inline-flex items-center gap-2 text-xs text-muted transition-colors hover:text-ink"
                    href={siteConfig.instagramUrl}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <Camera
                      aria-hidden="true"
                      className="text-ink"
                      size={14}
                    />
                    Instagram
                    <ArrowUpRight aria-hidden="true" size={12} />
                  </a>
                </li>
              )}
              {whatsAppHref && (
                <li>
                  <a
                    className="text-xs text-muted transition-colors hover:text-ink"
                    href={whatsAppHref}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    WhatsApp
                  </a>
                </li>
              )}
              {!siteConfig.instagramUrl && !whatsAppHref && (
                <li className="text-[0.58rem] leading-5 text-muted">
                  Social links can be added in the studio settings.
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-ink/10 pt-5 text-[0.58rem] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.studioName}. All rights
            reserved.
          </p>
          <p>Made with care for the moments that matter.</p>
        </div>
      </div>
    </footer>
  );
}
