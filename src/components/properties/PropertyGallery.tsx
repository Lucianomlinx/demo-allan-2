"use client";

import { ChevronLeft, ChevronRight, Images, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

interface PropertyGalleryProps {
  images: string[];
  title: string;
  code: string;
}

export function PropertyGallery({ images, title, code }: PropertyGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const total = images.length;
  const triggerRef = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const openGallery = useCallback((index: number) => {
    triggerRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    setLightboxIndex(index);
  }, []);

  const closeGallery = useCallback(() => {
    setLightboxIndex(null);
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  const showPrevious = useCallback(() => {
    setLightboxIndex((current) =>
      current === null ? current : (current - 1 + total) % total,
    );
  }, [total]);

  const showNext = useCallback(() => {
    setLightboxIndex((current) =>
      current === null ? current : (current + 1) % total,
    );
  }, [total]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") closeGallery();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    }

    window.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [lightboxIndex, closeGallery, showPrevious, showNext]);

  if (total === 0) return null;

  const activeIndex = lightboxIndex ?? 0;
  const activeImage = images[activeIndex];
  const sideImages = images.slice(1, 5);

  return (
    <>
      {/* Desktop: mosaico editorial */}
      <div className="hidden h-[520px] grid-cols-4 grid-rows-2 gap-2.5 lg:grid">
        <button
          type="button"
          onClick={() => openGallery(0)}
          aria-label={`Abrir galeria de fotos de ${title}`}
          className="group relative col-span-2 row-span-2 overflow-hidden rounded-[2px] bg-navy-100 text-left"
        >
          <Image
            src={images[0]}
            alt={`${title} — foto 1 de ${total}`}
            fill
            priority
            sizes="(min-width: 1024px) 640px, 100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
          <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-[2px] bg-navy-950/85 px-3.5 py-2 font-sans text-xs font-bold text-white backdrop-blur-sm transition-colors group-hover:bg-gold-500 group-hover:text-navy-950">
            <Images className="h-4 w-4" aria-hidden="true" />
            Ver galeria · {total} fotos
          </span>
        </button>

        {sideImages.map((image, index) => (
          <button
            key={image}
            type="button"
            onClick={() => openGallery(index + 1)}
            aria-label={`Abrir foto ${index + 2} de ${total} de ${title}`}
            className="group relative overflow-hidden rounded-[2px] bg-navy-100"
          >
            <Image
              src={image}
              alt=""
              fill
              sizes="(min-width: 1024px) 320px, 50vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
            />
            {index === sideImages.length - 1 && total > sideImages.length + 1 ? (
              <span className="absolute inset-0 flex items-center justify-center bg-navy-950/60 font-display text-lg font-bold text-white backdrop-blur-[1px] transition-colors group-hover:bg-navy-950/70">
                +{total - sideImages.length - 1} foto
                {total - sideImages.length - 1 === 1 ? "" : "s"}
              </span>
            ) : null}
          </button>
        ))}
      </div>

      {/* Mobile e tablet: capa + tira de miniaturas */}
      <div className="lg:hidden">
        <button
          type="button"
          onClick={() => openGallery(0)}
          aria-label={`Abrir galeria de fotos de ${title}`}
          className="group relative block aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-navy-100 text-left"
        >
          <Image
            src={images[0]}
            alt={`${title} — foto 1 de ${total}`}
            fill
            priority
            sizes="(min-width: 640px) 672px, 100vw"
            className="object-cover"
          />
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-[2px] bg-white/95 px-3 py-2 font-sans text-xs font-bold text-navy-950 shadow-sm">
            <Images className="h-3.5 w-3.5" aria-hidden="true" />
            Ver todas as {total} fotos
          </span>
          <span className="absolute right-3 top-3 rounded-[2px] bg-navy-950/80 px-2.5 py-1.5 text-[11px] font-semibold leading-none text-white backdrop-blur-sm">
            1 / {total}
          </span>
        </button>

        <div className="no-scrollbar mt-2.5 flex gap-2 overflow-x-auto pb-1">
          {images.slice(1).map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => openGallery(index + 1)}
              aria-label={`Abrir foto ${index + 2} de ${total} de ${title}`}
              className="relative h-16 w-24 shrink-0 overflow-hidden rounded-[2px] bg-navy-100"
            >
              <Image
                src={image}
                alt=""
                fill
                sizes="96px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Galeria de fotos de ${title}`}
          className="fixed inset-0 z-[100] flex flex-col bg-navy-950/95 text-white backdrop-blur-md"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeGallery();
          }}
        >
          <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-6">
            <p className="min-w-0 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-300">
              <span className="text-gold-400">{code}</span>
              <span className="mx-2 text-slate-500" aria-hidden="true">
                /
              </span>
              <span className="hidden sm:inline">Galeria de fotos</span>
              <span className="sm:hidden">Galeria</span>
            </p>
            <div className="flex shrink-0 items-center gap-3">
              <span
                className="font-sans text-sm font-semibold tabular-nums text-white"
                aria-live="polite"
              >
                {activeIndex + 1} / {total}
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeGallery}
                aria-label="Fechar galeria"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-3 pb-3 sm:px-20">
            <button
              type="button"
              onClick={showPrevious}
              aria-label="Foto anterior"
              className="absolute left-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-white/15 bg-navy-900/80 text-white backdrop-blur-sm transition-colors hover:bg-gold-500 hover:text-navy-950 sm:left-6 sm:h-12 sm:w-12"
            >
              <ChevronLeft className="h-6 w-6" aria-hidden="true" />
            </button>

            <div className="relative h-full w-full max-w-6xl">
              <Image
                key={activeImage}
                src={activeImage}
                alt={`${title} — foto ${activeIndex + 1} de ${total}`}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>

            <button
              type="button"
              onClick={showNext}
              aria-label="Próxima foto"
              className="absolute right-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-white/15 bg-navy-900/80 text-white backdrop-blur-sm transition-colors hover:bg-gold-500 hover:text-navy-950 sm:right-6 sm:h-12 sm:w-12"
            >
              <ChevronRight className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          <div className="border-t border-white/10 bg-navy-950/60 px-4 py-3 sm:px-6">
            <div className="no-scrollbar mx-auto flex max-w-4xl gap-2 overflow-x-auto">
              {images.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`Ver foto ${index + 1} de ${total}`}
                  aria-current={index === activeIndex}
                  className={cn(
                    "relative h-14 w-20 shrink-0 overflow-hidden rounded-[2px] border-2 transition sm:h-16 sm:w-24",
                    index === activeIndex
                      ? "border-gold-400 opacity-100"
                      : "border-transparent opacity-50 hover:opacity-85",
                  )}
                >
                  <Image
                    src={image}
                    alt=""
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
