import Image from "next/image";
import styles from "./ProfileImage.module.css";

interface ProfileImageProps {
  imageUrl?: string;
}

const FALLBACK_PROFILE =
  process.env.NEXT_PUBLIC_SUPABASE_URL +
  "/storage/v1/object/public/rabin/profile.png";

export default function ProfileImage({ imageUrl }: ProfileImageProps) {
  const profileSrc = imageUrl || FALLBACK_PROFILE;

  return (
    <div className="group relative z-20 flex-shrink-0">
      {/* Center-to-outer soft gray studio backdrop blending into white/dark background */}
      <div
        aria-hidden="true"
        className={`${styles.studioShade} pointer-events-none absolute -inset-12`}
      />

      {/* Frameless transparent cutout portrait with soft bottom dissolve */}
      <div
        className={`${styles.bottomFade} relative h-80 w-64 overflow-hidden sm:h-[360px] sm:w-72 md:h-[400px] md:w-80 lg:h-[450px] lg:w-[360px]`}
      >
        <Image
          alt="Rabin Glan"
          src={profileSrc}
          fill
          priority
          sizes="(max-width: 640px) 256px, (max-width: 768px) 288px, (max-width: 1024px) 320px, 360px"
          className="object-cover object-top origin-top scale-[1.12] transition-transform duration-700 ease-out group-hover:scale-[1.16]"
        />
      </div>
    </div>
  );
}
