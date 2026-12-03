"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { Baby, Crown, HandHeart, Leaf, Quote, Trees, UsersRound, type LucideIcon } from "lucide-react";

type Fio = {
  key: string;
  label: string;
  subtitle: string;
  icon: LucideIcon;
  text: string[];
  reflexao: string;
};

const fios: Fio[] = [
  {
    key: "ialorixas",
    label: "Ialorixás e Mestras",
    subtitle: "Liderança e Resistência",
    icon: Crown,
    text: [
      "São as matriarcas que mantêm os templos de pé. Ialorixás, mães de santo e mestras de terreiro carregam, ao mesmo tempo, a responsabilidade espiritual, o cuidado com a comunidade e a defesa pública dos direitos dos povos de terreiro.",
      "Foram elas que enfrentaram a perseguição policial, o preconceito e as tentativas de silenciamento — e, mesmo assim, mantiveram as portas abertas. Guiam com sabedoria e firmeza, e sua liderança é também liderança política contra o racismo religioso.",
    ],
    reflexao:
      "Liderar um terreiro é assumir um compromisso que não começa nem termina em nós. É manter a casa de pé, defender o direito de existir e entregar às próximas gerações um caminho mais livre do que aquele que recebemos.",
  },
  {
    key: "benzedeiras",
    label: "Benzedeiras",
    subtitle: "A Cura pela Palavra e pelas Ervas",
    icon: Leaf,
    text: [
      "Antes de existir posto de saúde no bairro, existia a benzedeira. Guardiãs do saber ancestral das plantas, das rezas e do cuidado cotidiano, elas acolhem corpo, mente e espírito de quem bate à porta — quase sempre sem cobrar nada.",
      "O conhecimento das benzedeiras sobre ervas, chás e banhos é patrimônio cultural do povo brasileiro e uma das formas mais antigas de saúde comunitária. Valorizá-las é reconhecer que o cuidado também se faz com palavra, escuta e fé.",
    ],
    reflexao:
      "O cuidado é a forma mais antiga de liderança. Honrar o saber das benzedeiras é afirmar que a saúde da comunidade também se faz com escuta, com as ervas e com a palavra — e esse é o compromisso que o Instituto assume.",
  },
  {
    key: "parteiras",
    label: "Parteiras",
    subtitle: "O Cuidado com a Vida que Chega",
    icon: Baby,
    text: [
      "Durante séculos, foram as parteiras que seguraram o nascimento nas periferias, nos quilombos, nas aldeias e nas comunidades tradicionais. Com ciência ancestral, afeto e dignidade, trouxeram ao mundo gerações inteiras onde o Estado não chegava.",
      "Elas ensinam que nascer é um acontecimento coletivo e sagrado, e que toda mulher merece ser cuidada com respeito. Seu saber dialoga hoje com o parto humanizado e com a luta contra a violência obstétrica, que atinge sobretudo as mulheres negras.",
    ],
    reflexao:
      "Toda vida chega pelas mãos de alguém. Nosso compromisso é dar continuidade a essa tradição: receber cada pessoa que chega com dignidade, respeito e cuidado.",
  },
  {
    key: "avos",
    label: "As Avós",
    subtitle: "A Raiz e a Oralidade",
    icon: Trees,
    text: [
      "As avós são a memória viva que atravessa gerações. Antes dos livros, foram suas vozes que guardaram nossa história: as cantigas, as receitas, os provérbios, os nomes de quem veio antes.",
      "Com elas aprendemos o respeito aos mais velhos e à terra, a paciência do tempo e a sabedoria de quem já viveu muito. Em uma sociedade que descarta os idosos, o terreiro faz o contrário: coloca a mais velha no centro.",
    ],
    reflexao:
      "A oralidade é a nossa biblioteca. Guardar a palavra das mais velhas e transmiti-la com fidelidade é dever de quem lidera — porque um povo que preserva sua memória nunca perde o rumo.",
  },
  {
    key: "maes-tias",
    label: "As Mães e Tias",
    subtitle: "O Colo e o Sustento",
    icon: HandHeart,
    text: [
      "São a base afetiva e material da comunidade. As mães e as tias alimentam, educam e protegem não só os próprios filhos, mas os filhos de todo mundo — porque, no terreiro e na periferia, criança é responsabilidade coletiva.",
      "Muitas vezes, sustentam a casa sozinhas, enfrentam dupla ou tripla jornada e ainda encontram força para cozinhar para dezenas em dia de festa ou de campanha solidária. Seu trabalho invisível é o que mantém o bairro de pé.",
    ],
    reflexao:
      "Quem sustenta a comunidade também precisa ser sustentada. Um terreiro comprometido com a ancestralidade cuida de quem cuida e reconhece o trabalho que tantas vezes ninguém vê.",
  },
  {
    key: "rede",
    label: "Irmãs, Amigas e Vizinhas",
    subtitle: "A Rede Viva do Terreiro",
    icon: UsersRound,
    text: [
      "É a solidariedade horizontal que transforma o bairro em quilombo urbano de apoio mútuo. A vizinha que cuida das crianças, a amiga que avisa da vaga de emprego, a irmã de fé que aparece com a marmita quando alguém adoece.",
      "Essa rede de mulheres não aparece nas estatísticas, mas é ela que garante que ninguém fique sem prato, sem abraço e sem notícia. É desse tecido que o Instituto Luz das Águas é feito.",
    ],
    reflexao:
      "A ancestralidade é coletiva. Quando uma mulher estende a mão para outra, um quilombo se refaz. O Instituto existe para fortalecer essa roda de mãos dadas.",
  },
];

export function FiosDaMemoria() {
  const [active, setActive] = useState(0);
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const last = fios.length - 1;
    let next: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = active === last ? 0 : active + 1;
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = active === 0 ? last : active - 1;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = last;
    if (next !== null) {
      e.preventDefault();
      setActive(next);
      tabRefs.current[next]?.focus();
    }
  };

  return (
    <div className="mt-10">
      <h3 className="flex items-center gap-3 font-serif text-3xl font-semibold text-terra">
        Fios da Nossa Memória
        <span aria-hidden="true" className="h-px flex-1 bg-ouro/40" />
      </h3>
      <p className="mt-2 text-terra-media">Clique ou toque em cada fio para conhecer as mulheres que tecem a nossa história.</p>

      <div
        role="tablist"
        aria-label="Fios da Nossa Memória"
        onKeyDown={onKeyDown}
        className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3"
      >
        {fios.map((f, i) => {
          const selected = i === active;
          const Icon = f.icon;
          return (
            <button
              key={f.key}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              id={`${baseId}-tab-${f.key}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${f.key}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              className={`group flex h-full flex-col items-start gap-2 rounded-2xl border p-4 text-left transition-all duration-300 ${
                selected
                  ? "border-ouro bg-terra text-creme shadow-lg shadow-terra/20"
                  : "border-areia-escura bg-creme/80 text-terra hover:-translate-y-0.5 hover:border-ouro/50 hover:shadow-md"
              }`}
            >
              <span
                className={`inline-flex size-10 items-center justify-center rounded-xl transition-colors ${
                  selected ? "bg-ouro-escuro text-creme" : "bg-areia text-ouro-escuro group-hover:bg-ouro/15"
                }`}
              >
                <Icon size={20} aria-hidden="true" />
              </span>
              <span className="font-serif text-lg font-semibold leading-tight sm:text-xl">{f.label}</span>
              <span className={`text-xs leading-snug ${selected ? "text-areia/80" : "text-terra-media"}`}>{f.subtitle}</span>
            </button>
          );
        })}
      </div>

      {/* Todos os painéis ocupam a mesma célula da grade: a altura acompanha o maior texto, sem saltos nem vazios. */}
      <div className="mt-5 grid">
        {fios.map((f, i) => {
          const selected = i === active;
          const Icon = f.icon;
          return (
            <div
              key={f.key}
              id={`${baseId}-panel-${f.key}`}
              role="tabpanel"
              aria-labelledby={`${baseId}-tab-${f.key}`}
              aria-hidden={!selected}
              inert={!selected}
              tabIndex={selected ? 0 : -1}
              className={`col-start-1 row-start-1 flex flex-col rounded-[2rem] border border-ouro/25 bg-creme p-6 shadow-xl shadow-terra/5 transition-all duration-500 ease-out sm:p-8 ${
                selected ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
              }`}
            >
              <div className="flex items-start gap-4">
                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-ouro-claro to-ouro text-creme shadow-md">
                  <Icon size={24} aria-hidden="true" />
                </span>
                <div>
                  <p className="font-serif text-2xl font-semibold leading-tight text-terra sm:text-3xl">{f.label}</p>
                  <p className="mt-1 text-sm font-semibold uppercase tracking-[0.16em] text-ouro-escuro">{f.subtitle}</p>
                </div>
              </div>
              <div className="mt-5 space-y-3 leading-relaxed text-terra-media">
                {f.text.map((t) => (
                  <p key={t.slice(0, 24)}>{t}</p>
                ))}
              </div>
              <figure className="mt-auto pt-6">
                <div className="rounded-2xl border-l-4 border-ouro bg-areia/70 p-5">
                  <Quote size={20} className="text-ouro" aria-hidden="true" />
                  <blockquote className="mt-2 font-serif text-xl italic leading-snug text-terra">{f.reflexao}</blockquote>
                  <figcaption className="mt-3 text-sm font-semibold tracking-wide text-ouro-escuro">— Mestra Bruna</figcaption>
                </div>
              </figure>
            </div>
          );
        })}
      </div>
    </div>
  );
}
