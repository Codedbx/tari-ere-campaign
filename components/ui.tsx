import Link from "next/link";

/* ---------- Buttons (docs/07 spec: rectangles, 4px radius, caps, no gradients) ---------- */

type ButtonVariant = "gold" | "outline" | "outline-light";

const buttonStyles: Record<ButtonVariant, string> = {
  gold: "bg-gold text-ink hover:bg-gold-deep",
  outline:
    "border-[1.5px] border-ink text-ink hover:bg-ink hover:text-cream",
  "outline-light":
    "border-[1.5px] border-cream/80 text-cream hover:bg-cream hover:text-ink",
};

export function ButtonLink({
  href,
  variant = "gold",
  children,
  external = false,
}: {
  href: string;
  variant?: ButtonVariant;
  children: React.ReactNode;
  external?: boolean;
}) {
  const className = `inline-flex min-h-12 items-center justify-center rounded-[4px] px-6 py-3 text-[0.8125rem] font-semibold uppercase tracking-[0.09em] transition-all duration-150 hover:-translate-y-px ${buttonStyles[variant]}`;
  if (external) {
    return (
      <a href={href} className={className} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

/* ---------- Water-line divider (docs/04 motif #1 — the creeks) ---------- */

export function WaterLine({ className = "text-ink/20" }: { className?: string }) {
  const wave =
    "M0 6 Q 15 0 30 6 T 60 6 T 90 6 T 120 6 T 150 6 T 180 6 T 210 6 T 240 6";
  return (
    <svg
      viewBox="0 0 240 12"
      preserveAspectRatio="none"
      className={`h-3 w-full max-w-48 ${className}`}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
    >
      <path d={wave} />
      <path d={wave} transform="translate(6 3.5)" opacity="0.55" />
    </svg>
  );
}

/* ---------- The paddle stroke — gold angled bar (docs/04) ---------- */

export function PaddleStroke({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block h-[3px] w-7 -skew-y-6 rounded-full bg-gold ${className}`}
    />
  );
}

/* ---------- Circular stamp badge (docs/04 motif #4 — the notary seal) ---------- */

export function StampBadge({
  text,
  center,
  className = "",
}: {
  text: string;
  center: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <defs>
        <path
          id="stamp-ring"
          d="M60,60 m-42,0 a42,42 0 1,1 84,0 a42,42 0 1,1 -84,0"
        />
      </defs>
      <circle
        cx="60"
        cy="60"
        r="56"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle
        cx="60"
        cy="60"
        r="31"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="2.5 3"
      />
      <text
        fontSize="9.5"
        fontWeight="600"
        letterSpacing="1.8"
        fill="currentColor"
      >
        <textPath href="#stamp-ring">{text}</textPath>
      </text>
      <text
        x="60"
        y="65"
        textAnchor="middle"
        fontSize="15"
        fontWeight="700"
        letterSpacing="1"
        fill="currentColor"
      >
        {center}
      </text>
    </svg>
  );
}

/* ---------- Section eyebrow + heading lockup ---------- */

export function SectionHeading({
  eyebrow,
  title,
  light = false,
  id,
}: {
  eyebrow: string;
  title: string;
  light?: boolean;
  id?: string;
}) {
  return (
    <div className="max-w-2xl">
      <p
        className={`eyebrow mb-3 flex items-center gap-3 ${
          light ? "text-gold-pale" : "text-delta"
        }`}
      >
        <PaddleStroke />
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`font-display text-[clamp(1.7rem,3vw+0.8rem,2.8rem)] font-semibold leading-[1.12] ${
          light ? "text-cream" : "text-ink"
        }`}
      >
        {title}
      </h2>
    </div>
  );
}
