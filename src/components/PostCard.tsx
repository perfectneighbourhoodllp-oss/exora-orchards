import Image from "next/image";
import Link from "next/link";
import { formatDate, type PostMeta } from "@/lib/blog";

export function PostCard({ post, featured = false }: { post: PostMeta; featured?: boolean }) {
  return (
    <article className={`post-card${featured ? " post-card--featured" : ""}`}>
      <Link href={`/blog/${post.slug}`} className="post-card__link">
        <div className="post-card__media">
          <Image src={post.cover} alt={post.coverAlt} fill sizes={featured ? "(max-width: 960px) 100vw, 640px" : "(max-width: 760px) 84vw, 380px"} style={post.coverPos ? { objectPosition: post.coverPos } : undefined} />
          <span className="post-card__cat">{post.category}</span>
        </div>
        <div className="post-card__body">
          <h3>{post.title}</h3>
          <p>{post.description}</p>
          <span className="post-card__meta">
            {formatDate(post.date)} · {post.readingMinutes} min read
          </span>
        </div>
      </Link>
    </article>
  );
}
