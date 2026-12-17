import type { Metadata } from "next";
import Link from "next/link";

import { LegalPage } from "@/components/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Delete your Wizlet account",
  description:
    "How to delete your Wizlet account and its data, from the app or by email, and what gets deleted.",
  alternates: { canonical: "/delete-account" },
};

export default function DeleteAccount() {
  return (
    <LegalPage
      title="Delete your Wizlet account"
      intro="You can delete your Wizlet account and all its learning data at any time."
    >
      <h2>In the app (fastest)</h2>
      <ol>
        <li>Open Wizlet.</li>
        <li>Go to the <strong>Settings</strong> tab.</li>
        <li>Under <strong>Account</strong>, tap <strong>Delete account</strong>.</li>
        <li>Confirm. Your account is deleted straight away.</li>
      </ol>

      <h2>By email</h2>
      <p>
        If you can&apos;t open the app (for example, you&apos;ve uninstalled it or changed phones), email{" "}
        <strong>{site.contactEmail}</strong> with the subject “Delete my Wizlet account”. Send it from the
        Google account you used with Wizlet, or tell us how you signed in. We&apos;ll confirm it&apos;s your
        account and delete it within 30 days.
      </p>

      <h2>What gets deleted</h2>
      <ul>
        <li>Your Wizlet account and sign-in, including the linked Google sign-in record</li>
        <li>Your name and profile photo</li>
        <li>Your languages, levels, daily words, learned words, reviews, quizzes and stats</li>
        <li>Your fact topics and all facts written for you</li>
        <li>Your Premium status and notification settings</li>
        <li>On your phone: the account&apos;s saved words, facts and preferences</li>
      </ul>

      <h2>What may be kept</h2>
      <ul>
        <li>A record of purchase events, without any link to you, for accounting.</li>
        <li>Google Play&apos;s own purchase records, under Google&apos;s policies.</li>
        <li>Server logs, for a short time, for security.</li>
      </ul>

      <h2>Before you delete</h2>
      <p>
        <strong>Deleting your account doesn&apos;t cancel a Premium subscription.</strong> Cancel it first in
        Google Play › Payments &amp; subscriptions › Subscriptions.
      </p>
      <p>
        Deletion can&apos;t be undone. Read more in our <Link href="/privacy-policy">Privacy Policy</Link>.
      </p>
    </LegalPage>
  );
}
