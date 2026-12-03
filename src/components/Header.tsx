"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { SolDasAguas } from "./icons";

const links = [
  { href: "#mestra", label: "A Mestra e as Mulheres" },
  { href: "#saberes", label: "Saberes Ancestrais" },
  { href: "#direitos", label: "Direitos e Leis" },
  { href: "#frentes", label: "Nossas Frentes" },
  { href: "#colabore", label: "Colabore" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid ? "border-b border-ouro/15 bg-creme/92 shadow-[0_8px_30px_-18px_rgb(62_39_35/0.35)] backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-terra focus:px-4 focus:py-2 focus:text-creme"
      >
        Pular para o conteúdo
      </a>
      <nav aria-label="Navegação principal" className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <a href="#inicio" className="group flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <SolDasAguas size={38} className="text-ouro transition-transform duration-500 group-hover:-translate-y-0.5" />
          <span className="flex flex-col leading-none">
            <span className="text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-ouro-escuro">Instituto</span>
            <span className="font-serif text-xl font-semibold text-terra sm:text-2xl">Luz das Águas</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-3 py-2 text-sm font-medium text-terra-media transition-colors hover:bg-areia hover:text-terra"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#colabore"
            className="hidden rounded-full border border-ouro/60 px-5 py-2 text-sm font-semibold text-terra transition-colors hover:border-ouro-escuro hover:bg-ouro-escuro hover:text-creme sm:inline-flex"
          >
            Fazer Parte
          </a>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full text-terra hover:bg-areia lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      <div
        id="menu-mobile"
        hidden={!open}
        className="border-t border-ouro/15 bg-creme px-4 pb-6 pt-2 lg:hidden"
      >
        <ul className="flex flex-col">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block border-b border-areia-escura/70 py-4 font-serif text-2xl text-terra"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#colabore"
          onClick={() => setOpen(false)}
          className="mt-6 flex w-full items-center justify-center rounded-full bg-terra px-5 py-3.5 font-semibold text-creme"
        >
          Fazer Parte
        </a>
      </div>
    </header>
  );
}
