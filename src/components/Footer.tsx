import { MapPin } from "lucide-react";
import { SITE, whatsappLink } from "@/lib/site";
import { InstagramIcon, SolDasAguas, WhatsAppIcon } from "./icons";

export function Footer() {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${SITE.address.street} - ${SITE.address.district}, ${SITE.address.city} - ${SITE.address.state}`,
  )}`;

  return (
    <footer className="relative overflow-hidden bg-terra text-areia">
      <svg aria-hidden="true" viewBox="0 0 1440 60" preserveAspectRatio="none" className="block h-10 w-full text-creme sm:h-14">
        <path d="M0 0h1440v20c-120 22-240 34-360 22S840 0 720 8 480 50 360 46 120 14 0 28Z" fill="currentColor" />
      </svg>

      <div className="mx-auto max-w-7xl px-4 pb-10 pt-14 sm:px-6 lg:px-8">
        <p className="mx-auto max-w-3xl text-center font-serif text-3xl italic leading-snug text-creme sm:text-4xl">
          “Axé que acolhe, cultura que liberta, cuidado que transforma.”
        </p>

        <div className="mt-14 grid gap-10 border-t border-creme/10 pt-12 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <SolDasAguas size={42} className="text-ouro-claro" />
              <span className="flex flex-col leading-none">
                <span className="text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-ouro-claro">Instituto</span>
                <span className="font-serif text-2xl font-semibold text-creme">Luz das Águas</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-areia/70">
              Da força do terreiro para a comunidade. Da ancestralidade para o futuro.
            </p>
          </div>

          <address className="not-italic">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-ouro-claro">Onde estamos</p>
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-4 flex gap-3 text-areia/90 hover:text-creme">
              <MapPin size={20} className="mt-0.5 shrink-0 text-ouro-claro" aria-hidden="true" />
              <span>
                {SITE.address.street}
                <br />
                {SITE.address.district}, {SITE.address.city} - {SITE.address.state}
              </span>
            </a>
          </address>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-ouro-claro">Acompanhe e fale conosco</p>
            <ul className="mt-4 space-y-3">
              <li>
                <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-areia/90 hover:text-creme">
                  <InstagramIcon className="text-ouro-claro" />@{SITE.instagram}
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink("Olá! Conheci o Instituto Luz das Águas pelo site e gostaria de saber mais sobre o trabalho de vocês.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-areia/90 hover:text-creme"
                >
                  <WhatsAppIcon className="text-ouro-claro" />
                  {SITE.whatsappDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-creme/10 pt-6 text-xs text-areia/55 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Instituto Luz das Águas · CNPJ {SITE.cnpj}</p>
          <p>Perus • São Paulo — Cultura, Cuidado e Resistência</p>
        </div>
      </div>
    </footer>
  );
}
