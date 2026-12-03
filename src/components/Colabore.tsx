import { ArrowUpRight, HandHelping, Lightbulb, Users } from "lucide-react";
import { SITE, whatsappLink } from "@/lib/site";
import { SectionHeading } from "./SectionHeading";
import { PixCopy } from "./PixCopy";
import { WhatsAppIcon } from "./icons";

const cards = [
  {
    icon: Users,
    title: "Quero Participar",
    text: "Seja voluntária ou voluntário e ajude na organização e na produção dos nossos eventos culturais e ações solidárias.",
    itens: ["Voluntariado", "Organização", "Produção de eventos culturais"],
    msg: "Olá! Conheci o Instituto Luz das Águas pelo site e gostaria de participar como voluntária ou voluntário. Como posso contribuir?",
  },
  {
    icon: Lightbulb,
    title: "Quero Oferecer",
    text: "Compartilhe seu saber e sua profissão com a comunidade, com respeito à nossa cultura e ao nosso território.",
    itens: ["Oficinas e palestras", "Arte e cultura", "Atendimento profissional: psicologia, saúde, direito", "Serviços"],
    msg: "Olá! Conheci o Instituto Luz das Águas pelo site e gostaria de oferecer meu trabalho ou meu saber à comunidade (oficina, palestra, atendimento ou serviço). Podemos conversar?",
  },
  {
    icon: HandHelping,
    title: "Quero Apoiar",
    text: "Fortaleça nossas campanhas com doações, divulgação ou parcerias com sua organização, coletivo ou empresa.",
    itens: ["Doações de alimentos e materiais", "Divulgação", "Parcerias institucionais"],
    msg: "Olá! Conheci o Instituto Luz das Águas pelo site e gostaria de apoiar as ações com doações, divulgação ou parceria. Como posso ajudar?",
  },
];

export function Colabore() {
  return (
    <section id="colabore" aria-labelledby="colabore-titulo" className="bg-papel relative overflow-hidden py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="colabore-titulo"
          eyebrow="Rede de Colaboração"
          title={
            <>
              Juntos <span className="italic text-ouro-escuro">somos mais fortes</span>
            </>
          }
          intro={
            <p>
              O Instituto Luz das Águas é feito de pessoas, histórias e propósitos. Doe tempo, talento ou apoio e venha fazer parte
              dessa rede de luz, cuidado e transformação.
            </p>
          }
        />

        <ul className="mt-14 grid gap-6 lg:grid-cols-3">
          {cards.map(({ icon: Icon, title, text, itens, msg }) => (
            <li
              key={title}
              className="group flex flex-col rounded-[2rem] border border-ouro/20 bg-creme p-8 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-ouro/50 hover:shadow-2xl hover:shadow-ouro/15"
            >
              <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-ouro-claro to-ouro text-creme shadow-md">
                <Icon size={26} aria-hidden="true" />
              </span>
              <h3 className="mt-6 font-serif text-3xl font-semibold text-terra">{title}</h3>
              <p className="mt-3 leading-relaxed text-terra-media">{text}</p>
              <ul className="mt-5 flex-1 space-y-2">
                {itens.map((i) => (
                  <li key={i} className="flex items-start gap-2.5 text-terra">
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rotate-45 bg-ouro" />
                    {i}
                  </li>
                ))}
              </ul>
              <a
                href={whatsappLink(msg)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center justify-between gap-2 rounded-full border border-terra/15 px-5 py-3 font-semibold text-terra transition-colors group-hover:border-ouro group-hover:bg-terra group-hover:text-creme"
              >
                Conversar pelo WhatsApp
                <ArrowUpRight size={18} aria-hidden="true" />
                <span className="sr-only">(abre em nova aba)</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-10 grid gap-8 overflow-hidden rounded-[2rem] border border-ouro/25 bg-areia p-7 sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <h3 className="font-serif text-3xl font-semibold text-terra">Campanhas solidárias com transparência</h3>
            <p className="mt-3 leading-relaxed text-terra-media">
              Toda contribuição financeira é destinada às ações do Instituto: cestas básicas, atividades para crianças, apoio às
              comunidades parceiras e manutenção dos nossos projetos. A chave PIX é o CNPJ do Instituto Luz das Águas.
            </p>
            <div className="mt-6">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-ouro-escuro">Chave PIX (CNPJ)</p>
              <PixCopy pix={SITE.pix} />
            </div>
          </div>
          <div className="rounded-3xl bg-terra p-7 text-creme">
            <WhatsAppIcon size={32} className="text-ouro-claro" />
            <p className="mt-4 font-serif text-2xl leading-snug">Quer fazer parte do Instituto Luz das Águas? Fale conosco.</p>
            <a
              href={whatsappLink("Olá! Conheci o Instituto Luz das Águas pelo site e gostaria de saber mais sobre o trabalho de vocês.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#25D366] px-6 py-3.5 font-semibold text-[#0b3d1f] transition-transform hover:scale-[1.02]"
            >
              <WhatsAppIcon size={20} />
              {SITE.whatsappDisplay}
              <span className="sr-only">(abre o WhatsApp em nova aba)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
