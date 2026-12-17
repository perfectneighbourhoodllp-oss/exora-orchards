"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { IconArrow, IconClose } from "./Icons";
import { Reveal } from "./Reveal";

export type GalleryShot = { src: string; alt: string; wide?: boolean; extra?: boolean };

/** Masonry gallery: mobile "show all" toggle, and tap any photo to view it full screen. */
export function GalleryGrid({ shots }: { shots: GalleryShot[] }) {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<number | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const touchX = useRef<number | null>(null);

  const toggle = () => {
    if (open) gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    setOpen(!open);
  };

  // On mobile the collapsed grid hides the extra shots, so stepping only walks the visible ones.
  const visible = useCallback(
    () => shots.map((_, i) => i).filter((i) => open || !shots[i].extra || window.innerWidth > 760),
    [shots, open],
  );
  const step = useCallback(
    (dir: 1 | -1) =>
      setView((cur) => {
        if (cur === null) return cur;
        const list = visible();
        const at = list.indexOf(cur);
        return list[(at + dir + list.length) % list.length];
      }),
    [visible],
  );
  const close = useCallback(() => {
    setView(null);
    lastFocus.current?.focus();
  }, []);

  useEffect(() => {
    if (view === null) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [view, close, step]);

  const current = view === null ? null : shots[view];

  return (
    <>
      <div ref={gridRef} className="gallery" data-expanded={open}>
        {shots.map((s, i) => (
          <Reveal as="figure" key={s.src} className={`gallery__item${s.extra ? " gallery__item--extra" : ""}`} delay={(i % 4) * 60}>
            <button
              type="button"
              className="gallery__open"
              aria-label={`View larger: ${s.alt}`}
              onClick={(e) => {
                lastFocus.current = e.currentTarget;
                setView(i);
              }}
            >
              <Image src={s.src} alt={s.alt} width={s.wide ? 1280 : 960} height={s.wide ? 960 : 1280} sizes="(max-width: 760px) 50vw, (max-width: 1100px) 33vw, 300px" />
            </button>
          </Reveal>
        ))}
      </div>
      <div className="gallery__more">
        <button type="button" className="btn btn--ghost" aria-expanded={open} onClick={toggle}>
          {open ? "Show fewer photos" : `Show all ${shots.length} photos`}
        </button>
      </div>

      {current ? createPortal(
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          onClick={(e) => e.target === e.currentTarget && close()}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <button ref={closeRef} type="button" className="lightbox__close" aria-label="Close" onClick={close}>
            <IconClose />
          </button>
          <button type="button" className="lightbox__nav lightbox__nav--prev" aria-label="Previous photo" onClick={() => step(-1)}>
            <IconArrow />
          </button>
          <figure className="lightbox__frame" onClick={(e) => e.target === e.currentTarget && close()}>
            <Image key={current.src} src={current.src} alt={current.alt} fill sizes="100vw" />
          </figure>
          <button type="button" className="lightbox__nav lightbox__nav--next" aria-label="Next photo" onClick={() => step(1)}>
            <IconArrow />
          </button>
          <p className="lightbox__count">
            {visible().indexOf(view!) + 1} / {visible().length}
          </p>
        </div>,
        document.body,
      ) : null}
    </>
  );
}
