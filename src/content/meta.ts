import type { Metadata } from "next";

export function pageMeta(title: string, description: string, path: string, image = "/opengraph-image"): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | Exora Orchards`, description, url: path, images: [image] },
    twitter: { title: `${title} | Exora Orchards`, description },
  };
}
