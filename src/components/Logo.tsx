import Image from "next/image";
import Link from "next/link";
import { useId } from "react";

/** Red tile with an outlined leaf: stem sweeping up from the lower left, vein curving into the blade. */
export function LogoMark({ title }: { title?: string }) {
  const g = useId();
  return (
    <svg viewBox="0 0 48 48" role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title ? <title>{title}</title> : null}
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FF3B45" />
          <stop offset="0.55" stopColor="#D3122F" />
          <stop offset="1" stopColor="#9A0820" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="13" fill={`url(#${g})`} />
      <g fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12.6 37.4c.6-3.4 2.6-6.4 5.4-8.4" />
        <path d="M18 29c-2.4-5.6 1.4-11.2 7.4-12.2 4.4-.8 7.6-2.6 9-5.2 2.6 5 2.2 11.6-1.6 15.6-4 4.2-10.6 5.4-14.8 1.8z" />
        <path d="M18.4 26.4c3.6-.4 7.4-1.8 9.8-4.2" />
      </g>
    </svg>
  );
}

/** Exora Orchards wordmark (brand artwork). Light version for dark backgrounds; full colour once the header turns solid. */
export function Logo() {
  return (
    <Link href="/" className="logo" aria-label="Exora Orchards — home">
      <Image className="logo__img logo__img--light" src="/images/logo-exora-orchards-light.png" alt="Exora Orchards" width={1131} height={254} priority sizes="220px" />
      <Image className="logo__img logo__img--color" src="/images/logo-exora-orchards.png" alt="" aria-hidden="true" width={1131} height={254} priority sizes="220px" />
    </Link>
  );
}
