import Image from "next/image";
import { HandHeart, Sprout, MessageCircle, Flame, Quote } from "lucide-react";
import { images } from "@/lib/images";
import { SectionHeading } from "./SectionHeading";
import { Ramo, SolDasAguas } from "./icons";

const linhagem = [
  {
    icon: MessageCircle,
    title: "A memória que se fala",
    text: "Antes dos livros, foram as vozes das mais velhas que guardaram nossa história. Cada cantiga, cada receita e cada conselho é arquivo vivo de um povo.",
  },
  {
    icon: HandHeart,
    title: "O cuidado que sustenta",
    text: "É das mãos das mulheres que nasce a cozinha coletiva, o colo para quem chega ferido, a rede que garante que ninguém fique sem prato nem sem abraço.",
  },
  {
    icon: Flame,
    title: "A resistência de todo dia",
    text: "Manter a porta do terreiro aberta, mesmo diante do preconceito, é um ato político. Foram as mulheres que, geração após geração, não deixaram essa chama apagar.",
  },
  {
    icon: Sprout,
    title: "A semente para o futuro",
    text: "Cuidar das crianças e das mais novas é garantir que a ancestralidade continue florescendo — com dignidade, liberdade e orgulho de quem somos.",
  },
];

export function MestraMulheres() {
  return (
    <section id="mestra" aria-labelledby="mestra-titulo">
      {/* Manifesto */}
      <div className="relative overflow-hidden bg-terra py-20 text-creme sm:py-28">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "radial-gradient(circle at 15% 20%, rgb(197 155 39 / 0.22), transparent 40%), radial-gradient(circle at 85% 90%, rgb(74 93 78 / 0.35), transparent 45%)",
          }}
        />
        <Ramo className="pointer-events-none absolute -right-4 top-6 hidden h-80 text-ouro-claro/15 lg:block" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:px-8">
          <figure className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div aria-hidden="true" className="moldura-organica-alt absolute -inset-5 bg-gradient-to-br from-ouro-claro/40 via-ouro/10 to-folha/40" />
            <div aria-hidden="true" className="moldura-organica absolute -inset-1.5 border border-ouro-claro/60" />
            <div className="moldura-organica relative aspect-[4/5] overflow-hidden shadow-2xl shadow-black/40">
              <Image
                src={images.fotoBruna}
                alt="Mestra Bruna, liderança do Templo e do Instituto Luz das Águas, com turbante vermelho, brincos dourados e fios de contas, fotografada de perfil durante uma vivência comunitária em Perus, São Paulo."
                placeholder="blur"
                sizes="(min-width: 1024px) 36vw, 90vw"
                className="h-full w-full object-cover object-[60%_center]"
              />
            </div>
            <figcaption className="relative -mt-14 ml-auto mr-2 max-w-xs rounded-3xl border border-ouro/30 bg-creme p-6 text-terra shadow-xl shadow-black/30 sm:-mr-6">
              <Quote size={24} className="text-ouro" aria-hidden="true" />
              <blockquote className="mt-2 font-serif text-lg italic leading-snug">
                Seja bem-vinda, seja bem-vindo. Aqui ninguém chega sozinho: chegamos com nossas mais velhas, com a terra e com as
                águas que nos trouxeram até agora.
              </blockquote>
              <p className="mt-3 text-sm font-semibold tracking-wide text-ouro-escuro">— Mestra Bruna</p>
            </figcaption>
          </figure>

          <div>
            <SectionHeading
              id="mestra-titulo"
              tone="dark"
              align="left"
              eyebrow="Manifesto da Mestra Bruna"
              title={<>Do terreiro para a comunidade. Da ancestralidade para o futuro.</>}
            />
            <div className="mt-10 space-y-6 font-serif text-xl leading-relaxed text-areia/90 sm:text-2xl">
              <p>
                Eu aprendi com as minhas mais velhas que terreiro é casa. Casa de quem tem fome, de quem tem dor, de quem precisa ser
                lembrado de que tem valor. O Instituto Luz das Águas nasce dessa certeza: o que a gente vive dentro do templo — o
                acolhimento, a partilha, o respeito à natureza — pode e deve transbordar para a rua, para o bairro, para a cidade.
              </p>
              <p>
                Por muito tempo nos ensinaram a esconder nossa fé. Por muito tempo fomos chamados de atraso, de perigo, de coisa
                ruim. Hoje eu digo, com a serenidade de quem conhece a própria raiz:{" "}
                <em className="text-ouro-claro">não vamos mais nos esconder.</em> Vamos ocupar a cultura, a educação e a política
                com a sabedoria que herdamos — e vamos fazer isso de mãos dadas.
              </p>
            </div>
            <p className="mt-10 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-ouro-claro">
              <span className="h-px w-10 bg-ouro-claro/70" aria-hidden="true" />
              Mestra Bruna, Templo Luz das Águas
            </p>
          </div>
        </div>
      </div>

      {/* Protagonismo feminino */}
      <div className="bg-papel relative overflow-hidden py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-start gap-14 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:px-8">
          <div className="lg:sticky lg:top-28">
            <figure className="relative mx-auto max-w-md">
              <div aria-hidden="true" className="absolute -left-5 -top-5 size-32 rounded-full bg-ouro-claro/20 blur-2xl" />
              <div aria-hidden="true" className="absolute -bottom-6 -right-6 size-40 rounded-full bg-folha/15 blur-2xl" />
              <div className="relative overflow-hidden rounded-[2.5rem] border-4 border-creme shadow-2xl shadow-terra/20 ring-1 ring-ouro/30">
                <Image
                  src={images.fotoProvaLancamento}
                  alt="Mestra Bruna, de turbante vermelho, ao lado de uma mais velha vestida de branco com turbante roxo, as duas segurando juntas um certificado no lançamento do Instituto Luz das Águas — símbolo da união e da força das mulheres de terreiro."
                  placeholder="blur"
                  sizes="(min-width: 1024px) 34vw, 90vw"
                  className="h-auto w-full"
                />
              </div>
              <figcaption className="mt-5 text-center text-sm text-terra-media">
                Gerações de mulheres lado a lado: quem ensinou e quem continua.
              </figcaption>
            </figure>
          </div>

          <div>
            <SectionHeading
              align="left"
              eyebrow="Protagonismo Feminino"
              title={
                <>
                  A força das mulheres <span className="italic text-ouro-escuro">que sustentam o mundo</span>
                </>
              }
              intro={
                <p>
                  Mães, avós, tias, irmãs, amigas e vizinhas. Nas tradições de matriz africana e afro-indígena, são as mulheres que
                  seguram a casa de pé — e, muitas vezes, o bairro inteiro. Elas transmitem a memória pela oralidade, cozinham para
                  dezenas, acolhem quem chega e resistem, todos os dias, ao racismo e ao machismo que tentam silenciá-las.
                </p>
              }
            />

            <ul className="mt-10 grid gap-5 sm:grid-cols-2">
              {linhagem.map(({ icon: Icon, title, text }) => (
                <li
                  key={title}
                  className="group rounded-3xl border border-areia-escura bg-creme/80 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ouro/40 hover:shadow-xl hover:shadow-ouro/10"
                >
                  <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-areia text-ouro-escuro transition-colors group-hover:bg-ouro group-hover:text-creme">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-serif text-2xl font-semibold text-terra">{title}</h3>
                  <p className="mt-2 leading-relaxed text-terra-media">{text}</p>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex gap-5 rounded-3xl bg-folha p-7 text-creme sm:p-8">
              <SolDasAguas size={44} className="shrink-0 text-ouro-claro" />
              <p className="font-serif text-xl leading-relaxed sm:text-2xl">
                A Mestra Bruna é continuadora e guardiã dessa linhagem matriarcal. Seu trabalho é honrar quem veio antes e abrir
                caminho para que as próximas mulheres cheguem mais longe — com voz, com estudo e com liberdade para viver sua fé.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
