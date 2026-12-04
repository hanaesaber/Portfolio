// Flat stationery pieces used across the page (the 3D ones live in DeskScene).

type OrnamentProps = { className?: string; color?: string };

/** Four-point sparkle. Decorative unless children are passed. */
export function Sparkle({
  className,
  color = "var(--color-orange)",
  children,
}: OrnamentProps & { children?: React.ReactNode }) {
  // Keep the caller's positioning (absolute/fixed) instead of fighting it with `relative`.
  const positioned = /\b(absolute|fixed|sticky)\b/.test(className ?? "");
  return (
    <span className={`${positioned ? "" : "relative "}inline-grid place-items-center ${className ?? ""}`}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true" focusable="false">
        <path
          d="M50 0 C54 36 64 46 100 50 C64 54 54 64 50 100 C46 64 36 54 0 50 C36 46 46 36 50 0Z"
          fill={color}
        />
      </svg>
      {children ? <span className="relative">{children}</span> : null}
    </span>
  );
}

/** Pink binder clip seen from the front, wire handles folded up. */
export function BinderClip({ className, color = "var(--color-orange)" }: OrnamentProps) {
  return (
    <svg viewBox="0 0 64 56" className={className} aria-hidden="true" focusable="false">
      <path d="M20 26 L22 4 Q22 2 24 2 L40 2 Q42 2 42 4 L44 26" fill="none" stroke="#9aa4b8" strokeWidth="3" />
      <path d="M6 24 H58 L52 54 H12 Z" fill={color} />
      <path d="M6 24 H58 L57 30 H7 Z" fill="#fff" opacity="0.35" />
      <path d="M12 54 H52 L51 50 H13 Z" fill="#000" opacity="0.15" />
    </svg>
  );
}

/** Yellow pointer cursor with a dark outline. */
export function Cursor({ className }: OrnamentProps) {
  return (
    <svg viewBox="0 0 40 48" className={className} aria-hidden="true" focusable="false">
      <path
        d="M4 3 L35 26 L21 28 L29 43 L22 46 L14 31 L4 40 Z"
        fill="var(--color-turq)"
        stroke="var(--color-ink)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Small blue down-caret that follows sub-headings on the reference sheets. */
export function Caret() {
  return (
    <span
      aria-hidden="true"
      className="inline-block size-0 border-x-[6px] border-t-[8px] border-x-transparent border-t-teal"
    />
  );
}

/** Bold sub-heading with its caret. */
export function SubHead({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="flex items-center gap-2 text-[1.05rem] font-extrabold text-ink">
      {children}
      <Caret />
    </h3>
  );
}

/** Pixel heading with the ">>>>" run the reference puts after section names. */
export function SectionTitle({
  id,
  children,
  tone = "light",
  chevrons = true,
  className = "",
}: {
  id?: string;
  children: React.ReactNode;
  tone?: "light" | "blue";
  chevrons?: boolean;
  className?: string;
}) {
  const color = tone === "light" ? "text-paper" : "text-teal";
  return (
    <h2 id={id} className={`pixel-title flex items-center gap-4 text-[clamp(2rem,5vw,3.4rem)] ${color} ${className}`}>
      <span className="[text-shadow:3px_3px_0_var(--color-teal)]">{children}</span>
      {chevrons ? (
        <span aria-hidden="true" className="text-[0.6em] tracking-[-0.15em] text-orange">
          &gt;&gt;&gt;&gt;
        </span>
      ) : null}
    </h2>
  );
}
