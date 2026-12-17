import type { Metadata } from "next";
import Link from "next/link";

import { LegalPage } from "@/components/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Support",
  description: "Get help with Wizlet: widgets, notifications, pronunciation, Premium and your account.",
  alternates: { canonical: "/support" },
};

const help = [
  {
    q: "The widget isn't updating",
    a: "Open Wizlet once so it can fetch today's words and facts. On some phones (Xiaomi, vivo, OPPO, Huawei), allow Wizlet to run in the background: Settings › Apps › Wizlet › Battery › No restrictions, and turn on Autostart if your phone has it.",
  },
  {
    q: "I don't get notifications",
    a: "Check that notifications are allowed for Wizlet in your phone's settings and that they're on in Wizlet's Settings tab. On some phones you also need to allow background activity (see above).",
  },
  {
    q: "“Hear the word” is silent or says there's no voice",
    a: "Wizlet uses your phone's text-to-speech. Turn the volume up, then add a voice for your language in Settings › System › Languages › Text-to-speech (the exact path varies by phone).",
  },
  {
    q: "I changed phones and lost my progress",
    a: "Progress follows your Google account. On the new phone, choose “I already have an account” and sign in with the same Google account. Guest accounts can't be moved; connect Google in Settings to keep them.",
  },
  {
    q: "Premium isn't unlocked after buying",
    a: "Make sure you're signed in to the same Google account in Google Play, then reopen Wizlet. Still stuck? Email us with your purchase's order number.",
  },
];

export default function Support() {
  return (
    <LegalPage
      title="Support"
      intro="Something not working, or a fact that's wrong? We're happy to help."
      updated={false}
    >
      <h2>Contact us</h2>
      <p>
        Email <strong>{site.contactEmail}</strong>. Tell us your phone model and what happened, and
        we&apos;ll get back to you.
      </p>

      <h2>Common questions</h2>
      {help.map((item) => (
        <section key={item.q}>
          <h3>{item.q}</h3>
          <p>{item.a}</p>
        </section>
      ))}

      <h2>Your data</h2>
      <p>
        See the <Link href="/privacy-policy">Privacy Policy</Link>, or{" "}
        <Link href="/delete-account">delete your account</Link>.
      </p>
    </LegalPage>
  );
}
