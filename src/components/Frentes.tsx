import Image from "next/image";
import { Feather, Flower2, HeartHandshake, ShoppingBasket, Building2, TreePine, Smile } from "lucide-react";
import { images, institutionalGallery } from "@/lib/images";
import { SectionHeading } from "./SectionHeading";
import { Gallery } from "./Gallery";

const pilares = [
  {
    n: "01",
    icon: Flower2,
    title: "Bem-Estar e Autocuidado",
    text: "Práticas integrativas que nutrem corpo, mente e espírito: massagem, cuidados com a pele, rodas de conversa e momentos de pausa para quem vive sobrecarregado.",
    color: "bg-ouro",
  },
  {
    n: "02",
    icon: Feather,
    title: "Arte e Poesia",
    text: "Expressão criativa, música e cultura como caminhos de libertação e identidade. A arte que nasce do terreiro conta nossa história com nossas próprias palavras.",
    color: "bg-[#B5502B]",
  },
  {
    n: "03",
    icon: HeartHandshake,
    title: "Acolhimento Psicológico",
    text: "Escuta qualificada e apoio emocional com sensibilidade e respeito, por profissionais que compreendem a realidade das periferias e das pessoas de terreiro.",
    color: "bg-folha",
  },
];

const acoes = [
  {
    icon: ShoppingBasket,
    title: "Arrecadação de cestas básicas",
    text: "Campanhas solidárias para garantir alimento na mesa de famílias da região de Perus.",
  },
  {
    icon: Building2,
    title: "Apoio ao CACP, em Perus",
    text: "Parceria e doações para fortalecer o trabalho social realizado no território.",
  },
  {
    icon: TreePine,
    title: "Aldeia Tekoa Pyau, no Jaraguá",
    text: "Parceria com o povo Guarani Mbya: troca de saberes e apoio às necessidades da aldeia.",
  },
  {
    icon: Smile,
    title: "Ações para as crianças",
    text: "Atividades e arrecadações solidárias que levam cuidado, brincadeira e dignidade à infância.",
  },
];

export function Frentes() {
  return (
    <section id="frentes" aria-labelledby="frentes-titulo" className="relative bg-areia py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="frentes-titulo"
          eyebrow="Nossas Frentes"
          title={
            <>
              Três pilares que se completam para <span className="italic text-ouro-escuro">promover equilíbrio</span>
            </>
          }
          intro={
            <p>
              Atuamos para que o cuidado que sempre existiu dentro do terreiro chegue, de forma organizada e contínua, a toda a
              comunidade.
            </p>
          }
        />

        <ol className="mt-14 grid gap-6 md:grid-cols-3">
          {pilares.map(({ n, icon: Icon, title, text, color }) => (
            <li
              key={title}
              className="group relative overflow-hidden rounded-[2rem] border border-ouro/15 bg-creme p-8 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-terra/10"
            >
              <span aria-hidden="true" className="absolute right-6 top-4 font-serif text-7xl font-semibold text-areia-escura/70">
                {n}
              </span>
              <span className={`relative inline-flex size-16 items-center justify-center rounded-full ${color} text-creme shadow-lg`}>
                <Icon size={28} aria-hidden="true" />
              </span>
              <h3 className="relative mt-6 font-serif text-3xl font-semibold leading-tight text-terra">{title}</h3>
              <p className="relative mt-3 leading-relaxed text-terra-media">{text}</p>
            </li>
          ))}
        </ol>

        {/* Impacto comunitário */}
        <div className="mt-24 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ouro-escuro">Impacto Comunitário e Vivências</p>
            <h3 className="mt-4 font-serif text-4xl font-semibold leading-tight text-terra text-balance sm:text-5xl">
              Do terreiro para as ruas de Perus e do Jaraguá
            </h3>
            <p className="mt-5 text-lg leading-relaxed text-terra-media">
              Nossa fé se mede pelo que fazemos juntos. Antes mesmo de ser Instituto, o Templo Luz das Águas já organizava redes de
              solidariedade no território — e agora damos a esse trabalho uma estrutura para ir mais longe.
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {acoes.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex gap-4 rounded-2xl bg-creme/80 p-5">
                  <Icon size={24} className="mt-0.5 shrink-0 text-folha" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-terra">{title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-terra-media">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <figure className="mt-12">
              <div className="overflow-hidden rounded-[2rem] rounded-tr-[6rem] shadow-xl shadow-terra/15">
                <Image
                  src={images.foto01}
                  alt="Integrantes do Templo Luz das Águas com roupas tradicionais de terreiro — saias rodadas, rendas brancas e turbantes coloridos — sorrindo e segurando um certificado durante o lançamento do Instituto Luz das Águas em Perus, São Paulo."
                  placeholder="blur"
                  sizes="(min-width: 1024px) 24vw, 46vw"
                  className="aspect-[3/4] h-auto w-full object-cover"
                />
              </div>
              <figcaption className="mt-3 text-sm text-terra-media">Lançamento do Instituto: reconhecimento e celebração.</figcaption>
            </figure>
            <figure>
              <div className="overflow-hidden rounded-[2rem] rounded-bl-[6rem] shadow-xl shadow-terra/15">
                <Image
                  src={images.foto02}
                  alt="Grupo da comunidade do Templo Luz das Águas, com vestes brancas, tecidos de estampas africanas e turbantes, abraçado e comemorando durante vivência cultural do Instituto Luz das Águas em Perus, São Paulo."
                  placeholder="blur"
                  sizes="(min-width: 1024px) 24vw, 46vw"
                  className="aspect-[3/4] h-auto w-full object-cover"
                />
              </div>
              <figcaption className="mt-3 text-sm text-terra-media">Vivência comunitária: alegria como resistência.</figcaption>
            </figure>
          </div>
        </div>

        {/* Galeria institucional */}
        <div className="mt-24">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ouro-escuro">Memória visual</p>
              <h3 className="mt-3 font-serif text-4xl font-semibold text-terra">Registros e Cartazes Institucionais</h3>
            </div>
            <p className="max-w-sm text-terra-media">Clique ou toque em uma imagem para ampliá-la e navegar pelos materiais oficiais.</p>
          </div>
          <div className="mt-8">
            <Gallery items={institutionalGallery} />
          </div>
        </div>
      </div>
    </section>
  );
}
