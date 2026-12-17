import Link from "next/link";

import { PlayButton } from "./play-button";
import { WizletMark } from "./wizlet-mark";

const nav = [
  { href: "/#widgets", label: "Widgets" },
  { href: "/#features", label: "Features" },
  { href: "/#languages", label: "Languages" },
  { href: "/#faq", label: "FAQ" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <Link
          href="/"
          className="flex items-center gap-2 text-2xl font-extrabold tracking-tight"
          aria-label="Wizlet home"
        >
          <WizletMark size={38} />
          <span>wizlet</span>
        </Link>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1 font-semibold">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-full px-4 py-2 hover:bg-card"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <PlayButton size="md" />
      </div>
    </header>
  );
}
