/*
  Custom line-drawn icon set (docs/09) — one consistent 1.5px stroke style.
  Deliberately NOT an icon library: these are drawn for this campaign
  (wave-shield, fish, market basket, book, ambulance boat, meeting call, paddle).
*/

import type { PillarIconName } from "@/lib/content/agenda";

interface IconProps {
  className?: string;
}

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function FloodIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden="true">
      <path d="M12 3 19 5.6V11c0 4.4-2.9 7.9-7 10-4.1-2.1-7-5.6-7-10V5.6L12 3Z" />
      <path d="M8.5 10.5c1.1-.9 2.3-.9 3.5 0s2.4.9 3.5 0" />
      <path d="M8.5 13.8c1.1-.9 2.3-.9 3.5 0s2.4.9 3.5 0" />
    </svg>
  );
}

export function LivelihoodsIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden="true">
      <path d="M3.5 11.5c2.4-3.6 6.2-5.2 10-4 2.4.8 4.2 2.2 5.4 4-1.2 1.8-3 3.2-5.4 4-3.8 1.2-7.6-.4-10-4Z" />
      <path d="m18.9 11.5 2.6-2.8v5.6l-2.6-2.8Z" />
      <circle cx="7.6" cy="10.8" r="0.4" fill="currentColor" stroke="none" />
      <path d="M5 19.5c1-.7 2-.7 3 0s2 .7 3 0M13 19.5c1-.7 2-.7 3 0" />
    </svg>
  );
}

export function WomenIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden="true">
      <path d="M5 9.5h14l-1.6 8.6a2 2 0 0 1-2 1.65H8.6a2 2 0 0 1-2-1.65L5 9.5Z" />
      <path d="M8.3 9.5a3.7 3.7 0 0 1 7.4 0" />
      <path d="M6 13h12M7 16.5h10" />
      <path d="M9.7 13v6M14.3 13v6" />
    </svg>
  );
}

export function EducationIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden="true">
      <path d="M12 6.2C10 4.8 7.6 4.2 4 4.2v13.9c3.6 0 6 .6 8 2 2-1.4 4.4-2 8-2V4.2c-3.6 0-6 .6-8 2Z" />
      <path d="M12 6.2v13.9" />
      <path d="M6.8 8.5c1.4.1 2.6.3 3.7.7M6.8 11.5c1.4.1 2.6.3 3.7.7M13.5 9.2c1.1-.4 2.3-.6 3.7-.7M13.5 12.2c1.1-.4 2.3-.6 3.7-.7" />
    </svg>
  );
}

export function HealthIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden="true">
      <path d="M3.5 14.5h17l-1.9 3.8a2 2 0 0 1-1.8 1.1H7.2a2 2 0 0 1-1.8-1.1l-1.9-3.8Z" />
      <path d="M12 3.5v7.5M8.4 7.2h7.2" />
      <path d="M7 14.5v-2.3M17 14.5v-2.3" />
    </svg>
  );
}

export function AccountabilityIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden="true">
      <path d="M3.5 10.5v3.4a1 1 0 0 0 1 1h2.1l4.9 4.6V5L6.6 9.5H4.5a1 1 0 0 0-1 1Z" />
      <path d="M15 9.3a3.9 3.9 0 0 1 0 5.4" />
      <path d="M17.7 6.7a7.6 7.6 0 0 1 0 10.6" />
    </svg>
  );
}

/* The paddle — the campaign's own mark (docs/04). */
export function PaddleIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden="true">
      <path d="m4.5 19.5 7.3-7.3" />
      <path d="M12.2 11.8c-.9-2.3-.3-4.6 1.6-6.5s4.2-2.5 6.5-1.6c.9 2.3.3 4.6-1.6 6.5s-4.2 2.5-6.5 1.6Z" />
      <path d="m3.2 18.2 2.6 2.6" />
    </svg>
  );
}

export function WhatsAppIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden="true">
      <path d="M12 3.8a8.2 8.2 0 0 0-7.1 12.3L3.8 20l4-1a8.2 8.2 0 1 0 4.2-15.2Z" />
      <path d="M9.3 8.6c-.3.1-.8.5-.8 1.4 0 2.3 3.2 5.2 5.5 5.5.9 0 1.3-.5 1.4-.8l.2-.9-1.9-.9-.8.8c-1-.4-2.2-1.6-2.6-2.6l.8-.8-.9-1.9-.9.2Z" />
    </svg>
  );
}

export function PillarIcon({
  name,
  className,
}: {
  name: PillarIconName;
  className?: string;
}) {
  switch (name) {
    case "flood":
      return <FloodIcon className={className} />;
    case "livelihoods":
      return <LivelihoodsIcon className={className} />;
    case "women":
      return <WomenIcon className={className} />;
    case "education":
      return <EducationIcon className={className} />;
    case "health":
      return <HealthIcon className={className} />;
    case "accountability":
      return <AccountabilityIcon className={className} />;
  }
}
