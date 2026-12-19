"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { IconArrow, IconClose } from "./Icons";
import { Reveal } from "./Reveal";

export type GalleryShot = { src: string; alt: string; wide?: boolean };

/** Masonry gallery on desktop, swipe carousel on phones; tap any photo to view it full screen. */
export function GalleryGrid({ shots }: { shots: GalleryShot[] }) {
  const [view, setView] = useState<number | null>(null);
  const [slide, setSlide] = useState(0);
  const gridRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const touchX = useRef<number | null>(null);

  // Phone view is a swipe carousel: track which slide is centred for the dots.
  const onScroll = () => {
    const el = gridRef.current;
    if (!el || el.scrollWidth <= el.clientWidth) return;
    const box = el.getBoundingClientRect();
    const mid = box.left + box.width / 2;
    let best = 0;
    let bestDist = Infinity;
    Array.from(el.children).forEach((it, i) => {
      const r = it.getBoundingClientRect();
      const d = Math.abs(r.left + r.width / 2 - mid);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    setSlide(best);
  };
  const goTo = (i: number) => {
    const el = gridRef.current;
    const it = el?.children[i];
    if (!el || !it) return;
    const box = el.getBoundingClientRect();
    const r = it.getBoundingClientRect();
    el.scrollBy({ left: r.left + r.width / 2 - (box.left + box.width / 2), behavior: "smooth" });
  };

  const step = useCallback(
    (dir: 1 | -1) => setView((cur) => (cur === null ? cur : (cur + dir + shots.length) % shots.length)),
    [shots.length],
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
      <div ref={gridRef} className="gallery" onScroll={onScroll}>
        {shots.map((s, i) => (
          <Reveal as="figure" key={s.src} className="gallery__item" delay={(i % 4) * 60}>
            <button
              type="button"
              className="gallery__open"
              aria-label={`View larger: ${s.alt}`}
              onClick={(e) => {
                lastFocus.current = e.currentTarget;
                setView(i);
              }}
            >
              <Image src={s.src} alt={s.alt} width={s.wide ? 1280 : 960} height={s.wide ? 960 : 1280} sizes="(max-width: 760px) 80vw, (max-width: 1100px) 33vw, 300px" />
            </button>
          </Reveal>
        ))}
      </div>
      <div className="gallery__dots" aria-hidden="true">
        {shots.map((s, i) => (
          <button key={s.src} type="button" tabIndex={-1} className={i === slide ? "is-active" : ""} onClick={() => goTo(i)} />
        ))}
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
            {view! + 1} / {shots.length}
          </p>
        </div>,
        document.body,
      ) : null}
    </>
  );
}
