import { playStoreUrl } from "@/lib/site";

/** "Get it on Google Play": the app's ink pill button with a store glyph. */
export function PlayButton({
  size = "lg",
  className = "",
}: {
  size?: "lg" | "md";
  className?: string;
}) {
  const padding = size === "lg" ? "px-7 py-4 text-lg" : "px-5 py-2.5 text-base";
  return (
    <a
      href={playStoreUrl}
      className={`inline-flex items-center gap-3 rounded-full border-2 border-ink bg-ink font-semibold text-white transition-transform hover:-translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ink ${padding} ${className}`}
    >
      <svg width="20" height="22" viewBox="0 0 20 22" aria-hidden="true">
        <path d="M1 1.5v19l10-9.5L1 1.5Z" fill="#FFE14D" />
        <path d="M1 1.5l13.5 7.7L11 11 1 1.5Z" fill="#fff" />
        <path d="M1 20.5 11 11l3.5 1.8L1 20.5Z" fill="#fff" opacity=".7" />
        <path d="m14.5 9.2 4 2.3c.7.4.7 1 0 1.4l-4 2.1L11 11l3.5-1.8Z" fill="#FFE14D" />
      </svg>
      <span>
        <span className="sr-only">Get Wizlet </span>
        {size === "lg" ? "Get it on Google Play" : "Get the app"}
      </span>
    </a>
  );
}
