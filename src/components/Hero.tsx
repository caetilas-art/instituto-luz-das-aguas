import Image from "next/image";
import { ArrowRight, Quote } from "lucide-react";
import { images } from "@/lib/images";
import { Ramo, SolDasAguas } from "./icons";

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="hero-titulo" className="bg-papel relative overflow-hidden pt-28 pb-20 sm:pt-32 lg:pb-28">
      <Ramo className="pointer-events-none absolute -left-10 top-24 hidden h-[420px] -scale-x-100 text-folha/15 md:block" />
      <Ramo className="pointer-events-none absolute -right-6 bottom-0 h-[340px] text-ouro/15" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:px-8">
        <div className="animate-fade-up">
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
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-terra px-7 py-3.5 font-semibold text-creme shadow-lg shadow-terra/15 transition-colors hover:bg-terra-media"
            >
              Conheça nossa história
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#direitos"
              className="inline-flex items-center justify-center rounded-full border border-terra/20 px-7 py-3.5 font-semibold text-terra transition-colors hover:border-ouro hover:text-ouro-escuro"
            >
              Conheça os direitos dos povos de terreiro
            </a>
          </div>
        </div>

        <figure className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div aria-hidden="true" className="moldura-organica-alt absolute -inset-4 bg-gradient-to-br from-ouro-claro/35 via-areia to-folha/20" />
          <div aria-hidden="true" className="moldura-organica absolute -inset-1 border border-ouro/50" />
          <div className="moldura-organica relative aspect-[4/5] overflow-hidden shadow-2xl shadow-terra/20">
            <Image
              src={images.fotoBruna}
              alt="Mestra Bruna, liderança do Templo e do Instituto Luz das Águas, com turbante vermelho, brincos dourados e fios de contas, fotografada de perfil durante uma vivência comunitária em Perus, São Paulo."
              placeholder="blur"
              priority
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="h-full w-full object-cover object-[60%_center]"
            />
          </div>

          <figcaption className="relative -mt-16 ml-auto mr-2 max-w-sm rounded-3xl border border-ouro/25 bg-creme/95 p-6 shadow-xl shadow-terra/10 backdrop-blur sm:-mr-6 lg:-ml-16 lg:mr-auto">
            <Quote size={26} className="text-ouro" aria-hidden="true" />
            <blockquote className="mt-2 font-serif text-xl italic leading-snug text-terra">
              Seja bem-vinda, seja bem-vindo. Aqui ninguém chega sozinho: chegamos com nossas mais velhas, com a terra e com as águas
              que nos trouxeram até agora.
            </blockquote>
            <p className="mt-4 text-sm font-semibold tracking-wide text-ouro-escuro">— Mestra Bruna</p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
