"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { Flame, Home, Leaf, Sparkles, Trees, XCircle, CheckCircle2, type LucideIcon } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

type Saber = {
  key: string;
  label: string;
  icon: LucideIcon;
  title: string;
  paragraphs: string[];
  mito: string;
  verdade: string;
  valores: string[];
};

const saberes: Saber[] = [
  {
    key: "terreiro",
    label: "Cultura de Terreiro",
    icon: Home,
    title: "O terreiro como quilombo urbano",
    paragraphs: [
      "Quando o povo negro foi arrancado de sua terra, levou consigo o que ninguém podia tirar: a memória, a música, a medicina das plantas e o sentido de comunidade. O terreiro é herdeiro direto dessa resistência — assim como os quilombos foram territórios de liberdade, os terreiros seguem sendo, nas cidades, lugares onde a dignidade negra e indígena se reorganiza.",
      "Dentro de um terreiro existe saúde integral: escuta, cuidado com o corpo, alimentação partilhada e fortalecimento emocional. Existe arte: canto, dança, percussão, costura, culinária. E existe solidariedade concreta: cestas básicas, roupas, encaminhamentos e uma rede de apoio que muitas vezes chega antes do poder público.",
    ],
    mito: "“Terreiro é lugar fechado, perigoso, que só interessa a quem é da religião.”",
    verdade:
      "Terreiros são patrimônio cultural vivo e equipamentos comunitários: acolhem vizinhos, educam crianças sobre suas raízes e ajudam a manter bairros inteiros de pé.",
    valores: ["Comunidade", "Memória", "Saúde integral", "Solidariedade"],
  },
  {
    key: "umbanda",
    label: "Umbanda",
    icon: Sparkles,
    title: "Umbanda: uma filosofia brasileira de caridade",
    paragraphs: [
      "A Umbanda é uma religião genuinamente brasileira, nascida do encontro entre as heranças africanas, os saberes dos povos originários e outras tradições presentes no país. Sua base é simples e profunda: a caridade, o acolhimento sem distinção e o respeito a todas as formas de vida.",
      "Para quem olha de fora, vale saber: a Umbanda ensina humildade, escuta e responsabilidade com o próximo. Valoriza a sabedoria dos mais velhos, a força da natureza e a ideia de que todo ser humano merece ser recebido com amor — independentemente de cor, classe, gênero ou crença.",
    ],
    mito: "“Umbanda é superstição ou algo para prejudicar os outros.”",
    verdade:
      "A Umbanda tem como princípio central a caridade e o bem ao próximo. É expressão legítima de fé, protegida pela Constituição como qualquer outra religião.",
    valores: ["Caridade", "Acolhimento", "Natureza", "Sabedoria afro-indígena"],
  },
  {
    key: "quimbanda",
    label: "Quimbanda",
    icon: Flame,
    title: "Quimbanda: autonomia, força vital e desmistificação",
    paragraphs: [
      "Poucas tradições foram tão perseguidas e caricaturadas quanto a Quimbanda. Muito do que se fala sobre ela vem de um olhar colonial e racista, que transformou em ‘mal’ tudo aquilo que não cabia na moral imposta pelos colonizadores — especialmente o que vinha de corpos negros, populares e femininos.",
      "Compreendida em sua dimensão cultural e filosófica, a Quimbanda fala de autonomia, de força vital, de enfrentar a vida com coragem e de assumir a responsabilidade pelo próprio caminho. É também uma tradição que acolhe quem foi empurrado para as margens e que valoriza a liberdade, inclusive a liberdade das mulheres sobre seus corpos e suas escolhas.",
    ],
    mito: "“Quimbanda é sinônimo de maldade e de culto ao mal.”",
    verdade:
      "Essa associação é fruto de séculos de demonização das culturas africanas. A Quimbanda é uma tradição religiosa legítima, com ética própria, e merece o mesmo respeito garantido a qualquer fé.",
    valores: ["Autonomia", "Coragem", "Força vital", "Empoderamento"],
  },
  {
    key: "afroindigena",
    label: "Saberes Afro-Indígenas",
    icon: Leaf,
    title: "A conexão sagrada com a terra, as águas e as ervas",
    paragraphs: [
      "Os povos africanos e os povos originários desta terra compartilham uma mesma compreensão: a natureza não é recurso, é parente. O rio, a mata, a pedra e a semente são sagrados porque sustentam a vida. Por isso nossas tradições cuidam das águas, conhecem as ervas e celebram os ciclos da terra.",
      "Esse saber é também uma tecnologia de futuro. Em tempos de crise climática, o conhecimento ancestral sobre plantas, alimentos, cuidado coletivo e preservação comunitária é uma contribuição concreta para o bem viver de toda a sociedade — e precisa ser reconhecido e protegido.",
    ],
    mito: "“Esses saberes são crendices sem valor diante da ciência.”",
    verdade:
      "Os conhecimentos tradicionais são reconhecidos como patrimônio e dialogam com a ciência, a saúde coletiva e a preservação ambiental. Respeitá-los é respeitar quem cuidou da terra por séculos.",
    valores: ["Terra", "Águas", "Ervas", "Bem viver"],
  },
];

export function Saberes() {
  const [active, setActive] = useState(0);
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const last = saberes.length - 1;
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

  const s = saberes[active];
  const Icon = s.icon;

  return (
    <section id="saberes" aria-labelledby="saberes-titulo" className="relative bg-areia py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="saberes-titulo"
          eyebrow="Saberes Ancestrais"
          title={
            <>
              Conhecer para respeitar: <span className="italic text-ouro-escuro">quebrando paradigmas</span>
            </>
          }
          intro={
            <p>
              O preconceito se alimenta do desconhecimento. Aqui compartilhamos, de forma aberta e didática, a dimensão cultural e
              filosófica das nossas tradições — sem expor aquilo que é íntimo, reservado e sagrado para quem vive a fé.
            </p>
          }
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[300px_1fr] lg:gap-10">
          <div
            role="tablist"
            aria-label="Saberes ancestrais"
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
            className="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0"
          >
            {saberes.map((item, i) => {
              const selected = i === active;
              const TabIcon = item.icon;
              return (
                <button
                  key={item.key}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  id={`${baseId}-tab-${item.key}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={`flex shrink-0 snap-start items-center gap-3 rounded-2xl border px-5 py-4 text-left transition-all duration-300 lg:w-full ${
                    selected
                      ? "border-ouro bg-terra text-creme shadow-lg shadow-terra/20"
                      : "border-areia-escura bg-creme text-terra hover:border-ouro/50"
                  }`}
                >
                  <span
                    className={`inline-flex size-10 items-center justify-center rounded-xl ${
                      selected ? "bg-ouro text-creme" : "bg-areia text-ouro-escuro"
                    }`}
                  >
                    <TabIcon size={20} aria-hidden="true" />
                  </span>
                  <span className="font-serif text-xl font-semibold whitespace-nowrap lg:whitespace-normal">{item.label}</span>
                </button>
              );
            })}
          </div>

          <div
            id={`${baseId}-panel`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${s.key}`}
            tabIndex={0}
            className="relative overflow-hidden rounded-[2rem] border border-ouro/20 bg-creme p-7 shadow-xl shadow-terra/5 sm:p-10"
          >
            <Trees aria-hidden="true" className="pointer-events-none absolute -right-6 -top-6 size-48 text-folha/5" />
            <div key={s.key} className="animate-fade-up relative">
              <div className="flex items-center gap-3">
                <Icon size={26} className="text-ouro" aria-hidden="true" />
                <h3 className="font-serif text-3xl font-semibold leading-tight text-terra sm:text-4xl">{s.title}</h3>
              </div>
              <div className="mt-6 space-y-4 text-lg leading-relaxed text-terra-media">
                {s.paragraphs.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>

              <div className="mt-8 grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-terra/10 bg-areia/70 p-5">
                  <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-terra-media">
                    <XCircle size={16} aria-hidden="true" /> O preconceito diz
                  </p>
                  <p className="mt-2 font-serif text-xl italic text-terra-media line-through decoration-ouro/60 decoration-1">
                    {s.mito}
                  </p>
                </div>
                <div className="rounded-2xl border border-folha/25 bg-folha-clara/60 p-5">
                  <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-folha">
                    <CheckCircle2 size={16} aria-hidden="true" /> A verdade é
                  </p>
                  <p className="mt-2 leading-relaxed text-terra">{s.verdade}</p>
                </div>
              </div>

              <ul className="mt-7 flex flex-wrap gap-2" aria-label="Valores centrais">
                {s.valores.map((v) => (
                  <li key={v} className="rounded-full border border-ouro/40 px-4 py-1.5 text-sm font-medium text-ouro-escuro">
                    {v}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
