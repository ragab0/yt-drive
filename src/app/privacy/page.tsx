import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "What LabTrans handles, where it is stored, and how your Google account and Drive data are used.",
};

const CONTACT_URL = "https://ragab-eid.vercel.app";

export default function PrivacyPage() {
  return (
    <main className="container max-w-3xl pb-24 pt-10 sm:pt-14">
      <Reveal>
        <p className="font-serif text-sm text-muted">
          Last updated: December 2, 2026
        </p>
        <h1 className="mt-2 text-4xl sm:text-5xl">Privacy Policy</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted">
          LabTrans moves YouTube videos into your own Google Drive. This page
          explains, in plain terms, what the service handles, why it needs it,
          and where it stays.
        </p>
      </Reveal>

      <div className="mt-12 space-y-10">
        <section>
          <h2 className="text-2xl">1. What LabTrans handles</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-muted">
            <li>
              <span className="text-fg">Your Google account.</span> When you
              connect Google, we receive your name, email address and profile
              picture, so we can greet you and show your session. This comes
              from the account you choose to sign in with.
            </li>
            <li>
              <span className="text-fg">The links you paste.</span> The YouTube
              video, playlist, Short or live stream you submit, together with
              the details we read from it: title, thumbnail, duration, video
              ids and the members of a playlist.
            </li>
            <li>
              <span className="text-fg">Your Drive folder.</span> The folder
              path you pick, and the video files LabTrans creates inside it.
            </li>
            <li>
              <span className="text-fg">Job details.</span> The status and
              progress of each save, and the result for every video (saved,
              skipped or failed).
            </li>
            <li>
              <span className="text-fg">Your theme.</span> Whether you prefer
              light or dark, remembered in this browser.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl">2. Where it stays</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-muted">
            <li>
              <span className="text-fg">In your browser.</span> Your job list
              and the folder paths you have used are kept in this browser&apos;s
              local storage under the key{" "}
              <code className="rounded bg-line/60 px-1.5 py-0.5 text-[0.85em]">
                labtrans:v2
              </code>
              , and your theme under{" "}
              <code className="rounded bg-line/60 px-1.5 py-0.5 text-[0.85em]">
                labtrans-theme
              </code>
              . They stay on your device. Clearing this site&apos;s data in your
              browser removes them.
            </li>
            <li>
              <span className="text-fg">On the server.</span> Your request is
              processed on the server to download the video and upload it to
              your Drive. A session cookie identifies you while you are signed
              in.
            </li>
            <li>
              <span className="text-fg">In Google Drive.</span> The videos you
              asked for, saved into the folder you chose. They remain yours.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl">3. Google user data</h2>
          <p className="mt-3 leading-relaxed text-muted">
            LabTrans asks Google for the narrow access it needs to write files
            into your Drive, and nothing more. Its use of information received
            from Google APIs adheres to the Google API Services User Data
            Policy, including the Limited Use requirements. In practice this
            means:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-muted">
            <li>
              We do not use your Google data for advertising, and we do not sell
              it.
            </li>
            <li>
              We do not let people read your Google data, and we do not transfer
              it except as needed to run the service, to comply with the law, or
              as part of a merger or acquisition.
            </li>
            <li>
              You can revoke access at any time from your Google Account&apos;s
              third-party apps page, or by signing out from the top right of
              LabTrans.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl">4. Sharing</h2>
          <p className="mt-3 leading-relaxed text-muted">
            We do not sell your information. It is handled only by the providers
            that make the service work: Google for signing in and writing to
            Drive, and the hosting provider that runs the server. We may
            disclose information if the law requires it.
          </p>
        </section>

        <section>
          <h2 className="text-2xl">5. How long it is kept</h2>
          <p className="mt-3 leading-relaxed text-muted">
            Your job history and folder paths live in your browser, so you are
            in control of them: sign out or clear this site&apos;s data to
            remove them. Anything held on the server is kept only as long as it
            is needed to complete your request and keep the service running.
          </p>
        </section>

        <section>
          <h2 className="text-2xl">6. Security</h2>
          <p className="mt-3 leading-relaxed text-muted">
            Traffic to and from LabTrans uses HTTPS, and access to your Drive is
            limited to the permission you grant. No service can promise perfect
            security, so avoid submitting links or details you consider
            confidential.
          </p>
        </section>

        <section>
          <h2 className="text-2xl">7. Children</h2>
          <p className="mt-3 leading-relaxed text-muted">
            LabTrans is not directed at children under 13, or the minimum age in
            your country, and we do not knowingly collect their information.
          </p>
        </section>

        <section>
          <h2 className="text-2xl">8. Changes</h2>
          <p className="mt-3 leading-relaxed text-muted">
            If this policy changes, the date at the top of this page will be
            updated. Continued use of LabTrans after a change means you accept
            the revised policy.
          </p>
        </section>

        <section>
          <h2 className="text-2xl">9. Contact</h2>
          <p className="mt-3 leading-relaxed text-muted">
            Questions about privacy? Reach the developer at{" "}
            <Link
              href={CONTACT_URL}
              target="_blank"
              className="text-fg underline decoration-line underline-offset-4 transition-colors hover:decoration-fg"
            >
              ragab-eid.vercel.app
            </Link>
            .
          </p>
        </section>
      </div>

      <p className="mt-14 border-t border-line pt-6 text-sm text-muted">
        See also the{" "}
        <Link
          href="/terms"
          className="text-fg underline decoration-line underline-offset-4 transition-colors hover:decoration-fg"
        >
          Terms of Service
        </Link>
        .
      </p>
    </main>
  );
}
