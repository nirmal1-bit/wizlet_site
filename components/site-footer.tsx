import Link from "next/link";

import { legalPages, site } from "@/lib/site";

import { WizletMark } from "./wizlet-mark";

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-line bg-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <Link href="/" className="flex items-center gap-2 text-xl font-extrabold tracking-tight">
            <WizletMark size={32} />
            <span>wizlet</span>
          </Link>
          <p className="mt-3 text-pencil">{site.tagline}.</p>
        </div>
        <nav aria-label="Legal and support">
          <ul className="grid grid-cols-2 gap-x-10 gap-y-3 font-medium">
            {legalPages.map((page) => (
              <li key={page.href}>
                <Link href={page.href} className="hover:underline hover:underline-offset-4">
                  {page.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="mx-auto max-w-6xl px-5 pb-10 text-sm text-pencil">
        © {site.operator}. Google Play and the Google Play logo are trademarks of Google LLC.
      </p>
    </footer>
  );
}
