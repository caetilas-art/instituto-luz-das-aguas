"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import type { GalleryItem } from "@/lib/images";

export function Gallery({ items }: { items: GalleryItem[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setIndex(null);
    lastTrigger.current?.focus();
  }, []);
  const prev = useCallback(() => setIndex((i) => (i === null ? i : (i - 1 + items.length) % items.length)), [items.length]);
  const next = useCallback(() => setIndex((i) => (i === null ? i : (i + 1) % items.length)), [items.length]);

  const isOpen = index !== null;

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [isOpen, close, prev, next]);

  // Swipe no celular
  const touchX = useRef<number | null>(null);

  const current = index !== null ? items[index] : null;

  return (
    <>
      <ul className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3">
        {items.map((item, i) => (
          <li key={item.title}>
            <button
              type="button"
              onClick={(e) => {
                lastTrigger.current = e.currentTarget;
                setIndex(i);
              }}
              className="group relative block w-full overflow-hidden rounded-3xl border border-ouro/20 bg-areia text-left shadow-md shadow-terra/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-ouro/15"
              aria-label={`Ampliar: ${item.title}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                placeholder="blur"
                sizes="(min-width: 1024px) 30vw, 48vw"
                className="aspect-square h-auto w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-terra via-terra/80 to-transparent p-3 pt-10 sm:p-4 sm:pt-12">
                <span className="font-serif text-base font-semibold leading-tight text-creme sm:text-xl">{item.title}</span>
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-creme/90 text-terra opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <ZoomIn size={18} aria-hidden="true" />
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {current && index !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${current.title} — imagem ${index + 1} de ${items.length}`}
          className="fixed inset-0 z-[60] flex flex-col bg-terra/95 backdrop-blur-sm"
          onClick={(e) => e.target === e.currentTarget && close()}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) (dx > 0 ? prev : next)();
            touchX.current = null;
          }}
        >
          <div className="flex items-center justify-between px-4 py-3 text-creme sm:px-6">
            <p className="text-sm font-medium text-areia/80">
              {index + 1} / {items.length}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              className="inline-flex size-11 items-center justify-center rounded-full bg-creme/10 hover:bg-creme/20"
              aria-label="Fechar visualização"
            >
              <X size={22} />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20" onClick={(e) => e.target === e.currentTarget && close()}>
            <Image
              key={index}
              src={current.src}
              alt={current.alt}
              placeholder="blur"
              loading="eager"
              sizes="(min-width: 1024px) 70vw, 100vw"
              className="animate-fade-up max-h-full w-auto rounded-2xl object-contain shadow-2xl"
              style={{ maxHeight: "calc(100dvh - 11rem)" }}
            />
            <button
              type="button"
              onClick={prev}
              aria-label="Imagem anterior"
              className="absolute left-2 top-1/2 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full bg-creme/10 text-creme hover:bg-creme/25 sm:inline-flex"
            >
              <ChevronLeft size={26} />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Próxima imagem"
              className="absolute right-2 top-1/2 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full bg-creme/10 text-creme hover:bg-creme/25 sm:inline-flex"
            >
              <ChevronRight size={26} />
            </button>
          </div>

          <div className="mx-auto w-full max-w-3xl px-4 py-5 text-center text-creme sm:px-6">
            <p className="font-serif text-2xl font-semibold">{current.title}</p>
            <p className="mt-1 text-sm leading-relaxed text-areia/80">{current.caption}</p>
            <div className="mt-4 flex justify-center gap-3 sm:hidden">
              <button type="button" onClick={prev} aria-label="Imagem anterior" className="inline-flex size-11 items-center justify-center rounded-full bg-creme/10">
                <ChevronLeft size={22} />
              </button>
              <button type="button" onClick={next} aria-label="Próxima imagem" className="inline-flex size-11 items-center justify-center rounded-full bg-creme/10">
                <ChevronRight size={22} />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
