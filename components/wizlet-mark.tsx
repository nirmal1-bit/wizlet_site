/** The Wizlet "fact card" mark (tool/brand/mark.svg in the app repo). */
export function WizletMark({
  size = 40,
  className,
  title,
}: {
  size?: number;
  className?: string;
  /** Without a title the mark is decorative (hidden from screen readers). */
  title?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <rect x="16" y="20" width="62" height="82" rx="10" fill="#fff" stroke="#161616" strokeWidth="5" transform="rotate(-12 47 61)" />
      <rect x="43" y="25" width="62" height="82" rx="10" fill="#161616" />
      <rect x="38" y="20" width="62" height="82" rx="10" fill="#FFE14D" stroke="#161616" strokeWidth="5" />
      <polyline points="51,46 60,80 69,60 78,80 87,46" fill="none" stroke="#161616" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
