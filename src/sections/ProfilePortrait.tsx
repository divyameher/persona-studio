import { useState } from "react";
import type { PortfolioProfile } from "../schemas/portfolio.types";

interface ProfilePortraitProps {
  profile: PortfolioProfile;
}

export function ProfilePortrait({ profile }: ProfilePortraitProps) {
  const [imageUnavailable, setImageUnavailable] = useState(false);
  const initials = profile.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("");

  return (
    <figure className="mx-auto w-full max-w-[18rem] overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-2">
      {profile.profileImage && !imageUnavailable ? (
        <img
          src={profile.profileImage}
          alt={profile.profileImageAlt || profile.name}
          loading="lazy"
          onError={() => setImageUnavailable(true)}
          className="aspect-[4/5] w-full rounded-[1.5rem] object-cover"
        />
      ) : (
        <div
          role="img"
          aria-label={profile.name}
          className="flex aspect-[4/5] items-center justify-center rounded-[1.5rem] bg-[var(--background)] text-5xl font-semibold tracking-tight text-[var(--accent)]"
        >
          {initials}
        </div>
      )}
    </figure>
  );
}
