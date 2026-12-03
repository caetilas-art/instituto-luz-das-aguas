import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { images } from "@/lib/images";
import { Ramo, SolDasAguas } from "./icons";

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="hero-titulo" className="bg-papel relative overflow-hidden pt-28 pb-20 sm:pt-32 lg:pb-28">
      <Ramo className="pointer-events-none absolute -left-10 top-24 hidden h-[420px] -scale-x-100 text-folha/15 md:block" />
      <Ramo className="pointer-events-none absolute -right-6 bottom-0 h-[340px] text-ouro/15" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:px-8">
        <div className="animate-fade-up min-w-0">
          <p className="inline-flex items-center gap-2 rounded-full border border-ouro/30 bg-creme/80 px-4 py-2 text-xs font-semibold tracking-wide text-ouro-escuro sm:text-sm">
            <SolDasAguas size={20} className="text-ouro" />
            Perus • São Paulo | Cultura, Cuidado e Resistência
          </p>

          <h1 id="hero-titulo" className="mt-7 font-serif text-[2.35rem] font-semibold leading-[1.06] text-terra text-balance sm:text-5xl lg:text-[3.6rem]">
            Cultivando essências, transformando vidas:{" "}
            <span className="italic texto-ouro">a força ancestral do terreiro</span> como ponte para o cuidado, a cultura e o bem viver.
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-terra-media text-pretty">
            O <strong className="font-semibold text-terra">Instituto Luz das Águas</strong> nasce do Templo Luz das Águas, em Perus,
            Zona Noroeste de São Paulo. Somos um espaço de acolhimento, memória e transformação social guiado pelos ensinamentos de
            matriz africana e afro-indígena — onde a cultura de terreiro se abre para a comunidade como lugar de cuidado, educação,
            arte e defesa de direitos.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#mestra"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-terra text-center sm:whitespace-nowrap px-7 py-3.5 font-semibold text-creme shadow-lg shadow-terra/15 transition-colors hover:bg-terra-media"
            >
              Conheça nossa história
              <ArrowRight size={18} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#direitos"
              className="inline-flex items-center justify-center rounded-full border border-terra/20 text-center sm:whitespace-nowrap px-7 py-3.5 font-semibold text-terra transition-colors hover:border-ouro hover:text-ouro-escuro"
            >
              Direitos dos povos de terreiro
            </a>
          </div>
        </div>

        <figure className="relative mx-auto w-full max-w-lg lg:max-w-none">
          <div className="relative">
            <div aria-hidden="true" className="moldura-organica-alt absolute -inset-6 bg-gradient-to-br from-ouro-claro/30 via-areia to-folha/15 blur-[2px]" />
            <div aria-hidden="true" className="moldura-organica absolute -inset-2 border border-ouro/45" />
            <div className="relative overflow-hidden rounded-[2.75rem] border-4 border-creme shadow-2xl shadow-ouro/25 ring-1 ring-ouro/35">
              <Image
                src={images.logo}
                alt="Logo oficial do Instituto Luz das Águas: sol dourado nascendo sobre as águas, com o nome do Instituto em letras douradas e o lema “Cultivando essências, transformando vidas”."
                placeholder="blur"
                priority
                sizes="(min-width: 1024px) 44vw, 92vw"
                className="h-auto w-full"
              />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[2.5rem] shadow-[inset_0_0_60px_rgb(250_246_240/0.55)]" />
            </div>
          </div>
          <figcaption className="mt-10 flex items-center justify-center gap-3 text-center text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-ouro-escuro sm:text-xs sm:tracking-[0.24em]">
            <span aria-hidden="true" className="hidden h-px w-8 bg-ouro/60 min-[380px]:block" />
            Do terreiro para a comunidade
            <span aria-hidden="true" className="hidden h-px w-8 bg-ouro/60 min-[380px]:block" />
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
