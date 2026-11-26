import { MessageCircle, Zap } from "lucide-react";
import { SITE_CONFIG } from "@/src/config/site";
import { trackEvent } from "@/src/lib/analytics";

export function Footer() {
  const { brand, navLinks, whatsapp } = SITE_CONFIG;
  const currentYear = new Date().getFullYear();
  const whatsappUrl = whatsapp.buildUrl();

  return (
    <>
      <footer className="border-t border-white/10 bg-[#050C09] pb-24 pt-12 md:pb-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div className="space-y-2">
              <a
                href="#topo"
                className="inline-flex items-center gap-2 font-display text-lg font-bold text-white"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#25D366]/15 border border-[#25D366]/35 text-[#25D366]">
                  <Zap className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                </span>
                <span>{brand.name}</span>
              </a>
              <p className="max-w-sm text-xs leading-relaxed text-white/55">
                {brand.tagline}
              </p>
            </div>

            <nav
              aria-label="Navegação do rodapé"
              className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-white/65"
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="py-1.5 transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("cta_click", {
                    label: "WhatsApp Footer",
                    location: "footer",
                  })
                }
                className="py-1.5 text-[#25D366] transition-colors hover:text-[#20BD5A]"
              >
                WhatsApp
              </a>
            </nav>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-3 border-t border-white/[0.07] pt-6 text-xs text-white/45 sm:flex-row sm:items-center">
            <p>
              © {currentYear} {brand.copyrightOwner}. Todos os direitos reservados.
            </p>
            <p>Atendimento em português para pequenas e médias empresas no Brasil.</p>
          </div>
        </div>
      </footer>

      {/* Mobile Floating WhatsApp CTA (respects iOS safe-area) */}
      <div
        className="fixed right-4 z-30 md:hidden"
        style={{ bottom: "calc(1rem + env(safe-area-inset-bottom, 0px))" }}
      >
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar com a Reflexsus no WhatsApp"
          onClick={() =>
            trackEvent("cta_click", {
              label: "Botão flutuante mobile",
              location: "mobile_floating",
            })
          }
          className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-[#04140B] shadow-[0_12px_32px_rgba(37,211,102,0.45)] transition-transform active:scale-[0.98]"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </>
  );
}
