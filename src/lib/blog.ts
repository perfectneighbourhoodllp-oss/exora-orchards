import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

/** Blog posts live as Markdown files with YAML frontmatter in /content/blog. */
const DIR = path.join(process.cwd(), "content/blog");

export type PostMeta = {
  slug: string;
  title: string;
  /** Shorter title for search results (Google cuts titles at ~60 characters). Falls back to title. */
  seoTitle?: string;
  description: string;
  date: string;
  updated?: string;
  category: string;
  keywords: string[];
  cover: string;
  coverAlt: string;
  /** CSS object-position for the cover crop, e.g. "50% 10%" for a portrait photo. */
  coverPos?: string;
  faqs: { q: string; a: string }[];
  readingMinutes: number;
};
export type Post = PostMeta & { html: string; toc: { id: string; text: string }[] };

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/&[a-z#0-9]+;/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const stripTags = (s: string) => s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"');

function render(md: string) {
  const toc: { id: string; text: string }[] = [];
  let html = marked.parse(md, { async: false, gfm: true }) as string;

  // Anchor ids on h2/h3, collect h2s for the table of contents.
  html = html.replace(/<h([23])>([\s\S]*?)<\/h\1>/g, (_m, level: string, inner: string) => {
    const id = slugify(inner);
    if (level === "2") toc.push({ id, text: stripTags(inner) });
    return `<h${level} id="${id}">${inner}</h${level}>`;
  });
  // Tables scroll inside their own box on phones.
  html = html.replace(/<table>/g, '<div class="table-wrap"><table class="data data--prose">').replace(/<\/table>/g, "</table></div>");
  // External links open in a new tab.
  html = html.replace(/<a href="(https?:\/\/[^"]+)"/g, '<a href="$1" target="_blank" rel="noopener noreferrer"');
  return { html, toc };
}

function read(file: string): Post {
  const raw = fs.readFileSync(path.join(DIR, file), "utf8");
  const { data, content } = matter(raw);
  const words = content.split(/\s+/).filter(Boolean).length;
  const { html, toc } = render(content);
  return {
    slug: file.replace(/\.md$/, ""),
    title: String(data.title),
    seoTitle: data.seoTitle ? String(data.seoTitle) : undefined,
    description: String(data.description),
    date: String(data.date),
    updated: data.updated ? String(data.updated) : undefined,
    category: String(data.category ?? "Farmland basics"),
    keywords: Array.isArray(data.keywords) ? data.keywords.map(String) : [],
    cover: String(data.cover ?? "/images/aerial-1.jpg"),
    coverAlt: String(data.coverAlt ?? ""),
    coverPos: data.coverPos ? String(data.coverPos) : undefined,
    faqs: Array.isArray(data.faqs) ? data.faqs.map((f: { q: string; a: string }) => ({ q: String(f.q), a: String(f.a) })) : [],
    readingMinutes: Math.max(1, Math.round(words / 220)),
    html,
    toc,
  };
}

export function getAllPosts(): Post[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map(read)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.title.localeCompare(b.title)));
}

export function getPost(slug: string): Post | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}

export function relatedPosts(post: Post, n = 3): Post[] {
  const others = getAllPosts().filter((p) => p.slug !== post.slug);
  return [...others.filter((p) => p.category === post.category), ...others.filter((p) => p.category !== post.category)].slice(0, n);
}

export const formatDate = (d: string) => new Date(`${d}T00:00:00+05:30`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
