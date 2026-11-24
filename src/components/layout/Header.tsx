import { useState } from "react";
import { Menu, MessageCircle, X, Zap } from "lucide-react";
import { SITE_CONFIG } from "@/src/config/site";
import { trackEvent } from "@/src/lib/analytics";
import { Button } from "@/src/components/ui/button";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const whatsappUrl = SITE_CONFIG.whatsapp.buildUrl();

  const handleCtaClick = (location: string) => {
    trackEvent("cta_click", { label: SITE_CONFIG.whatsapp.displayLabel, location });
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/[0.08] bg-[#07100C]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#topo"
          className="inline-flex items-center gap-2 text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0"
          aria-label={`${SITE_CONFIG.brand.name} — voltar ao início`}
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#25D366]/15 border border-[#25D366]/35 text-[#25D366]">
            <Zap className="h-4 w-4 fill-current" aria-hidden="true" />
          </span>
          <span className="font-display text-xl font-bold tracking-tight text-white">
            {SITE_CONFIG.brand.name}
          </span>
        </a>

        {/* Zone 2: Desktop Navigation */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-white/70"
        >
          {SITE_CONFIG.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-2 transition-colors hover:text-white whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleCtaClick("header_desktop")}
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{SITE_CONFIG.whatsapp.displayLabel}</span>
            </a>
          </Button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white/85 transition-colors hover:bg-white/10 md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Compact Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Menu mobile"
          className="border-t border-white/[0.08] bg-[#09140F] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {SITE_CONFIG.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-medium text-white/80 transition-colors hover:bg-white/[0.06] hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2">
              <Button asChild className="w-full">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleCtaClick("header_mobile");
                  }}
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{SITE_CONFIG.whatsapp.displayLabel}</span>
                </a>
              </Button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
