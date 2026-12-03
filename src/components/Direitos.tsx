"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { ChevronDown, Gavel, Landmark, Megaphone, Phone, Scale, ShieldAlert, type LucideIcon } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

type Item = { title: string; ref?: string; body: string[] };
type Aba = { key: string; label: string; icon: LucideIcon; resumo: string; itens: Item[] };

const abas: Aba[] = [
  {
    key: "leis",
    label: "O que diz a Constituição e as Leis",
    icon: Scale,
    resumo:
      "A liberdade religiosa é um direito fundamental no Brasil. Ninguém pode ser perseguido, humilhado ou impedido de praticar sua fé — e o racismo religioso é crime.",
    itens: [
      {
        title: "Liberdade de crença e proteção dos locais de culto",
        ref: "Constituição Federal de 1988, art. 5º, VI",
        body: [
          "“É inviolável a liberdade de consciência e de crença, sendo assegurado o livre exercício dos cultos religiosos e garantida, na forma da lei, a proteção aos locais de culto e a suas liturgias.”",
          "Na prática: o terreiro é um local de culto protegido pela Constituição, com a mesma dignidade de uma igreja, mesquita ou sinagoga. O art. 5º, VIII, garante, ainda, que ninguém será privado de direitos por motivo de crença religiosa.",
        ],
      },
      {
        title: "O Estado é laico",
        ref: "Constituição Federal de 1988, art. 19, I",
        body: [
          "O poder público não pode favorecer nem embaraçar o funcionamento de nenhuma religião. Isso significa que agentes públicos — de escolas a forças de segurança — devem tratar todas as tradições com igualdade e respeito.",
        ],
      },
      {
        title: "Lei nº 14.532/2023: injúria racial é crime de racismo",
        ref: "Altera a Lei nº 7.716/1989 e o Código Penal",
        body: [
          "A lei equiparou a injúria racial ao crime de racismo, que, pela Constituição (art. 5º, XLII), é inafiançável e imprescritível, sujeito à pena de reclusão.",
          "Ela também passou a punir, com as mesmas penas, quem obstar, impedir ou empregar violência contra quaisquer manifestações ou práticas religiosas, e determinou que o juiz considere discriminatória qualquer atitude que cause constrangimento, humilhação ou exposição indevida a grupos minoritários.",
        ],
      },
      {
        title: "Lei nº 7.716/1989 (Lei Caó) e o Código Penal",
        ref: "Crimes de preconceito e ultraje a culto",
        body: [
          "A Lei Caó define como crime praticar, induzir ou incitar a discriminação ou o preconceito de raça, cor, etnia, religião ou procedência nacional.",
          "O Código Penal (art. 208) também prevê como crime escarnecer de alguém publicamente por motivo de crença, impedir ou perturbar cerimônia ou prática de culto religioso, e vilipendiar publicamente ato ou objeto de culto.",
        ],
      },
    ],
  },
  {
    key: "panorama",
    label: "Panorama Atual da Legislação",
    icon: Landmark,
    resumo:
      "Nas últimas décadas, o Brasil avançou no reconhecimento dos povos tradicionais de matriz africana como patrimônio cultural e sujeitos de direitos. Mas a lei só vale quando é cumprida.",
    itens: [
      {
        title: "Estatuto da Igualdade Racial",
        ref: "Lei nº 12.288/2010, arts. 23 a 26",
        body: [
          "Reconhece o direito à liberdade de consciência e de crença das religiões de matriz africana, o livre exercício dos cultos, a proteção de seus espaços e a assistência religiosa em hospitais e outras instituições — e determina que o poder público combata a intolerância religiosa.",
        ],
      },
      {
        title: "Povos e comunidades tradicionais",
        ref: "Decreto nº 6.040/2007",
        body: [
          "Institui a Política Nacional de Desenvolvimento Sustentável dos Povos e Comunidades Tradicionais, que abrange os povos de terreiro e garante o reconhecimento de seus territórios, identidades, formas de organização e saberes.",
        ],
      },
      {
        title: "Terreiros como patrimônio cultural",
        ref: "Tombamentos e registros pelo IPHAN e órgãos estaduais e municipais",
        body: [
          "Desde o tombamento do Terreiro da Casa Branca do Engenho Velho, em Salvador, em 1984, diversos terreiros passaram a ser reconhecidos como patrimônio cultural brasileiro. É o reconhecimento oficial de que essas casas guardam parte essencial da memória do país.",
        ],
      },
      {
        title: "Datas de memória e luta",
        ref: "Lei nº 11.635/2007 e Lei nº 14.519/2023",
        body: [
          "O dia 21 de janeiro é o Dia Nacional de Combate à Intolerância Religiosa, em memória de Mãe Gilda de Ogum, vítima de ataques por sua fé. O dia 21 de março é o Dia Nacional das Tradições das Raízes de Matrizes Africanas e Nações do Candomblé.",
        ],
      },
    ],
  },
  {
    key: "pautas",
    label: "Pautas Urgentes e Resistência",
    icon: Megaphone,
    resumo:
      "Os direitos existem no papel, mas os ataques continuam. Estas são as lutas que o Instituto Luz das Águas assume como compromisso público.",
    itens: [
      {
        title: "Fim das invasões e interrupções arbitrárias de cultos",
        body: [
          "Nenhuma casa de fé pode ser invadida, depredada ou ter suas atividades interrompidas por preconceito — seja por vizinhos, grupos organizados ou abordagens abusivas de agentes públicos. Exigimos protocolos de atuação que respeitem a liberdade religiosa garantida pela Constituição.",
        ],
      },
      {
        title: "Combate à banalização das nossas práticas",
        body: [
          "Nossas tradições não são fantasia, piada nem enredo de terror. Cobramos responsabilidade da mídia, das escolas e das redes sociais para que deixem de reproduzir estereótipos que alimentam a violência.",
        ],
      },
      {
        title: "Segurança jurídica para os templos",
        body: [
          "Muitos terreiros funcionam em imóveis precários, sem regularização ou sem acesso às mesmas isenções e garantias concedidas a outras religiões. Defendemos políticas de regularização fundiária, apoio jurídico e acesso igualitário a direitos.",
        ],
      },
      {
        title: "Respeito institucional às lideranças religiosas",
        body: [
          "Mães, pais, mestras e mestres de terreiro são lideranças comunitárias e devem ser reconhecidos e ouvidos por governos, conselhos e instituições — com o mesmo respeito dedicado a lideranças de qualquer outra fé.",
        ],
      },
    ],
  },
];

export function Direitos() {
  const [active, setActive] = useState(0);
  const [openItem, setOpenItem] = useState<number | null>(0);
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (i: number) => {
    setActive(i);
    setOpenItem(0);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const last = abas.length - 1;
    let next: number | null = null;
    if (e.key === "ArrowRight") next = active === last ? 0 : active + 1;
    if (e.key === "ArrowLeft") next = active === 0 ? last : active - 1;
    if (next !== null) {
      e.preventDefault();
      select(next);
      tabRefs.current[next]?.focus();
    }
  };

  const aba = abas[active];

  return (
    <section id="direitos" aria-labelledby="direitos-titulo" className="bg-papel relative overflow-hidden py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="direitos-titulo"
          eyebrow="Direitos dos Povos de Terreiro"
          title={
            <>
              Racismo religioso <span className="italic text-ouro-escuro">é crime.</span> Informação é proteção.
            </>
          }
          intro={
            <p>
              Conhecer a lei é o primeiro passo para exigir respeito. Reunimos aqui, em linguagem acessível, o que garante a
              legislação brasileira e quais são as pautas que ainda precisam avançar.
            </p>
          }
        />

        <div
          role="tablist"
          aria-label="Temas sobre direitos"
          onKeyDown={onKeyDown}
          className="mt-14 grid gap-3 md:grid-cols-3"
        >
          {abas.map((a, i) => {
            const selected = i === active;
            const TabIcon = a.icon;
            return (
              <button
                key={a.key}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                id={`${baseId}-tab-${a.key}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls={`${baseId}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => select(i)}
                className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition-all duration-300 ${
                  selected
                    ? "border-ouro-escuro bg-ouro-escuro text-creme shadow-lg shadow-ouro/25"
                    : "border-areia-escura bg-creme text-terra hover:border-ouro/50"
                }`}
              >
                <TabIcon size={24} aria-hidden="true" className="shrink-0" />
                <span className="font-semibold leading-snug">{a.label}</span>
              </button>
            );
          })}
        </div>

        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${aba.key}`}
          className="mt-6 rounded-[2rem] border border-ouro/20 bg-creme p-5 shadow-xl shadow-terra/5 sm:p-8"
        >
          <p key={aba.key} className="animate-fade-up font-serif text-2xl leading-snug text-terra sm:text-[1.7rem]">
            {aba.resumo}
          </p>

          <ul className="mt-7 divide-y divide-areia-escura border-y border-areia-escura">
            {aba.itens.map((item, i) => {
              const expanded = openItem === i;
              const panelId = `${baseId}-${aba.key}-item-${i}`;
              return (
                <li key={item.title}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={panelId}
                      onClick={() => setOpenItem(expanded ? null : i)}
                      className="flex w-full items-start justify-between gap-4 py-5 text-left"
                    >
                      <span>
                        <span className="block text-lg font-semibold text-terra">{item.title}</span>
                        {item.ref ? <span className="mt-1 block text-sm font-medium text-ouro-escuro">{item.ref}</span> : null}
                      </span>
                      <ChevronDown
                        size={22}
                        aria-hidden="true"
                        className={`mt-1 shrink-0 text-ouro transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
                      />
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    className={`grid transition-all duration-300 ease-out ${expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                  >
                    <div className="overflow-hidden" inert={!expanded}>
                      <div className="space-y-3 pb-6 pr-8 leading-relaxed text-terra-media">
                        {item.body.map((b) => (
                          <p key={b.slice(0, 24)}>{b}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Canais de denúncia */}
        <aside aria-labelledby="denuncie-titulo" className="mt-8 grid gap-6 rounded-[2rem] bg-terra p-7 text-creme sm:p-10 lg:grid-cols-[1fr_1.3fr] lg:items-center">
          <div>
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-ouro-claro">
              <ShieldAlert size={16} aria-hidden="true" /> Sofreu ou presenciou racismo religioso?
            </p>
            <h3 id="denuncie-titulo" className="mt-3 font-serif text-3xl font-semibold leading-tight">
              Não se cale. Denuncie.
            </h3>
            <p className="mt-3 leading-relaxed text-areia/80">
              Guarde provas (fotos, vídeos, prints, nomes de testemunhas) e procure ajuda. Você não está sozinha, não está sozinho.
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-3">
            {[
              { icon: Phone, t: "Disque 100", d: "Direitos Humanos — ligação gratuita, 24 horas, de qualquer telefone." },
              { icon: ShieldAlert, t: "190", d: "Polícia Militar, em caso de violência ou invasão em andamento." },
              { icon: Gavel, t: "Boletim de Ocorrência", d: "Em São Paulo, a DECRADI é especializada em crimes raciais e de intolerância." },
            ].map(({ icon: I, t, d }) => (
              <li key={t} className="rounded-2xl border border-creme/10 bg-creme/5 p-5">
                <I size={22} className="text-ouro-claro" aria-hidden="true" />
                <p className="mt-3 font-semibold">{t}</p>
                <p className="mt-1 text-sm leading-relaxed text-areia/75">{d}</p>
              </li>
            ))}
          </ul>
        </aside>

        <p className="mt-6 text-center text-sm text-terra-media/80">
          Conteúdo de caráter informativo e educativo. Não substitui a orientação de advogadas, advogados ou da Defensoria Pública.
        </p>
      </div>
    </section>
  );
}
