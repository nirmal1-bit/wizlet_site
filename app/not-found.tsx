import Link from "next/link";

import { WizletMark } from "@/components/wizlet-mark";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-5 py-28 text-center">
      <WizletMark size={96} />
      <h1 className="mt-8 text-4xl font-extrabold tracking-tight">This page isn&apos;t here</h1>
      <p className="mt-3 text-lg text-pencil">The link may be old, or the page moved.</p>
      <Link
        href="/"
        className="mt-8 rounded-full border-2 border-ink bg-ink px-6 py-3 font-semibold text-white"
      >
        Back to Wizlet
      </Link>
    </div>
  );
}
