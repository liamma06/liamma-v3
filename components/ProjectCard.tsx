import type { ReactNode } from "react";
import Image from "next/image";
import { LazyVideo } from "./LazyVideo";

interface ProjectCardProps {
  /** Image or .mp4 under /public */
  media: string;
  title: string;
  date: string;
  description: ReactNode;
  href: string;
}

export function ProjectCard({ media, title, date, description, href }: ProjectCardProps) {
  const link = { href, target: "_blank", rel: "noopener noreferrer" };

  return (
    <div className="flex flex-col gap-2 transition-transform duration-200 ease-out hover:-translate-y-1">
      <a {...link} aria-label={title} className="relative overflow-hidden rounded-sm aspect-[3/2] block bg-surface">
        {media.endsWith(".mp4") ? (
          <LazyVideo src={media} className="absolute inset-0 w-full h-full object-cover" />
        ) : (
          <Image src={media} alt="" fill sizes="(max-width: 768px) 100vw, 24rem" className="object-cover" />
        )}
      </a>
      <div className="flex justify-between items-baseline mt-1">
        <a {...link} className="wiggle-link text-sm font-medium text-foreground">{title}</a>
        <span className="text-xs text-subtle">{date}</span>
      </div>
      <p className="text-xs leading-relaxed text-muted">{description}</p>
    </div>
  );
}
