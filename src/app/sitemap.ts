import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/content/site";
import { getAllPosts } from "@/lib/blog";

const routes: { path: string; priority: number; freq: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { path: "/", priority: 1, freq: "weekly" },
  { path: "/pomegranate", priority: 0.8, freq: "monthly" },
  { path: "/location", priority: 0.8, freq: "monthly" },
  { path: "/faq", priority: 0.8, freq: "monthly" },
  { path: "/blog", priority: 0.8, freq: "weekly" },
  { path: "/about", priority: 0.7, freq: "monthly" },
  { path: "/contact", priority: 0.8, freq: "yearly" },
  { path: "/disclaimer", priority: 0.3, freq: "yearly" },
  { path: "/privacy", priority: 0.3, freq: "yearly" },
  { path: "/terms", priority: 0.3, freq: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const posts: MetadataRoute.Sitemap = getAllPosts().map((p) => ({
    url: absoluteUrl(`/blog/${p.slug}`),
    lastModified: new Date(p.updated ?? p.date),
    changeFrequency: "monthly",
    priority: 0.7,
    images: [absoluteUrl(p.cover)],
  }));
  return [...routes.map((r) => ({
    url: absoluteUrl(r.path),
    lastModified,
    changeFrequency: r.freq,
    priority: r.priority,
    ...(r.path === "/" ? { images: [absoluteUrl("/images/hero-poster.jpg")], videos: [{ title: "Pomegranate orchard, from flower to fruit", thumbnail_loc: absoluteUrl("/images/hero-poster.jpg"), description: "Representative footage of a pomegranate orchard: blossom, ripening fruit and fresh arils.", content_loc: absoluteUrl("/media/hero-1080.mp4") }] } : {}),
  })), ...posts];
}
