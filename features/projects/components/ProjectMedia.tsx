import Image from "next/image";
import { resolveProjectImage } from "../utils/projectHelpers";

interface ProjectMediaProps {
  name: string;
  type: string;
  imageUrl?: string;
  primaryLink?: string;
  priority?: boolean;
}

export default function ProjectMedia({
  name,
  type,
  imageUrl,
  primaryLink,
  priority = false,
}: ProjectMediaProps) {
  const mediaContent = (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-gray-200/80 bg-gray-50 shadow-sm transition-all duration-300 group-hover:shadow-lg dark:border-dark-border dark:bg-dark-card/60">
      {imageUrl && (
        <Image
          src={resolveProjectImage(imageUrl)}
          alt={`${name} - ${type}`}
          fill
          priority={priority}
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      )}

      {!imageUrl && (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-primary-600 to-primary-700 text-white">
          <span className="text-5xl font-bold opacity-30">
            {name.substring(0, 2).toUpperCase()}
          </span>
          <span className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] opacity-70">
            {type}
          </span>
        </div>
      )}
    </div>
  );

  if (primaryLink) {
    return (
      <a
        href={primaryLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${name}`}
        className="group block w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-600 rounded-2xl"
      >
        {mediaContent}
      </a>
    );
  }

  return <div className="group w-full">{mediaContent}</div>;
}
