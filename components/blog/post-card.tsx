import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";

import type { PostSummary } from "@/lib/posts";
import { Badge } from "@/components/ui/badge";

export function PostCard({
  post,
  headingLevel = "h2",
}: {
  post: PostSummary;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white p-5 shadow-[0_12px_32px_-24px_rgba(16,47,36,0.18)] transition-all duration-200 hover:border-brand/25">
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-muted">
        <Image
          src={post.image}
          alt={post.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <Badge className="absolute left-4 top-4 bg-white/95 shadow-sm backdrop-blur">
          {post.category}
        </Badge>
      </div>

      <div className="flex flex-1 flex-col pt-5">
        <p className="flex items-center gap-2 text-xs uppercase tracking-[0.1em] text-muted-foreground">
          <time dateTime={post.dateISO}>{post.date}</time>
          <span aria-hidden>·</span>
          <span className="flex items-center gap-1">
            <Clock className="size-3" aria-hidden />
            {post.readingTime}
          </span>
        </p>
        <Heading className="mt-3 text-balance text-2xl font-bold leading-snug tracking-tight text-ink transition-colors group-hover:text-brand">
          <Link
            href={`/blog-news/${post.slug}`}
            className="after:absolute after:inset-0 focus-visible:outline-none"
          >
            {post.title}
          </Link>
        </Heading>
        <p className="mt-3 line-clamp-3 flex-1 text-pretty text-sm leading-relaxed text-muted-foreground">
          {post.excerpt}
        </p>
        <p className="mt-6 flex items-center justify-between border-t pt-5 text-sm">
          <span className="text-muted-foreground">{post.author}</span>
          <span className="flex size-9 items-center justify-center rounded-full border text-muted-foreground transition-all duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-white">
            <ArrowUpRight className="size-4" aria-hidden />
          </span>
        </p>
      </div>
    </article>
  );
}
