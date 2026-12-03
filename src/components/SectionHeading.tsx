import { SolDasAguas } from "./icons";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  id?: string;
};

export function SectionHeading({ eyebrow, title, intro, align = "center", tone = "light", id }: Props) {
  const centered = align === "center";
  const dark = tone === "dark";
  return (
    <div className={`${centered ? "mx-auto text-center" : ""} max-w-3xl`}>
      <p
        className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] ${
          dark ? "text-ouro-claro" : "text-ouro-escuro"
        }`}
      >
        <SolDasAguas size={22} className={dark ? "text-ouro-claro" : "text-ouro"} />
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`mt-4 font-serif text-4xl font-semibold leading-[1.08] text-balance sm:text-5xl ${
          dark ? "text-creme" : "text-terra"
        }`}
      >
        {title}
      </h2>
      <div className={`mt-5 flex items-center gap-3 ${centered ? "justify-center" : ""}`} aria-hidden="true">
        <span className="h-px w-12 bg-ouro/60" />
        <span className="size-1.5 rotate-45 bg-ouro" />
        <span className="h-px w-12 bg-ouro/60" />
      </div>
      {intro ? (
        <div className={`mt-6 text-lg leading-relaxed text-pretty ${dark ? "text-areia/85" : "text-terra-media"}`}>
          {intro}
        </div>
      ) : null}
    </div>
  );
}
