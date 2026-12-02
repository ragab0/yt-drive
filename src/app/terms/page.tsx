import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The rules for using LabTrans to save YouTube videos into your own Google Drive.",
};

const CONTACT_URL = "https://ragab-eid.vercel.app";

export default function TermsPage() {
  return (
    <main className="container max-w-3xl pb-24 pt-10 sm:pt-14">
      <Reveal>
        <p className="font-serif text-sm text-muted">
          Last updated: December 2, 2026
        </p>
        <h1 className="mt-2 text-4xl sm:text-5xl">Terms of Service</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted">
          These terms govern your use of LabTrans, a free tool that saves
          YouTube videos into your own Google Drive. By using it, you agree to
          them.
        </p>
      </Reveal>

      <div className="mt-12 space-y-10">
        <section>
          <h2 className="text-2xl">1. The service</h2>
          <p className="mt-3 leading-relaxed text-muted">
            LabTrans lets you paste a YouTube link, choose a folder in your
            Drive, and have the video downloaded and uploaded there. A job queue
            works through the videos on the server, and you watch its progress.
            The service is provided free of charge.
          </p>
        </section>

        <section>
          <h2 className="text-2xl">2. Your account</h2>
          <p className="mt-3 leading-relaxed text-muted">
            Using LabTrans requires a Google account and permission to write to
            your Drive. Keep your account secure, and remember that you are
            responsible for activity that happens under it.
          </p>
        </section>

        <section>
          <h2 className="text-2xl">3. Acceptable use</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-muted">
            <li>
              Only save content you have the right to save, and respect
              YouTube&apos;s Terms of Service, copyright, and the rights of
              content owners.
            </li>
            <li>
              Do not use LabTrans to copy or share material you do not have
              permission for, or for piracy or any other unlawful purpose.
            </li>
            <li>
              Do not abuse the service: no attempts to overload, disrupt,
              reverse-engineer or bypass it, and no automated bulk use.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl">4. Your content</h2>
          <p className="mt-3 leading-relaxed text-muted">
            You keep all rights to the links you submit and to the files saved
            into your Drive. You give LabTrans permission to process them solely
            to run the service, for example to download a video and write it to
            your folder.
          </p>
        </section>

        <section>
          <h2 className="text-2xl">5. Third-party services</h2>
          <p className="mt-3 leading-relaxed text-muted">
            LabTrans depends on Google for signing in and writing to Drive, and
            on YouTube for the source videos. Your use of those services is also
            governed by their own terms, and we are not responsible for their
            availability or their actions.
          </p>
        </section>

        <section>
          <h2 className="text-2xl">6. Availability</h2>
          <p className="mt-3 leading-relaxed text-muted">
            The service may be slow or unavailable at times. For example, the
            server sleeps when nobody has used it for a while and wakes on the
            first visit, which can take up to a minute. We may change or stop
            LabTrans at any time, without notice.
          </p>
        </section>

        <section>
          <h2 className="text-2xl">7. Disclaimer</h2>
          <p className="mt-3 leading-relaxed text-muted">
            LabTrans is provided &quot;as is&quot; and &quot;as
            available&quot;, without warranties of any kind, express or implied,
            including fitness for a particular purpose and non-infringement. We
            do not guarantee that a download will succeed, that files will
            always be correct, or that the service will be uninterrupted.
          </p>
        </section>

        <section>
          <h2 className="text-2xl">8. Limitation of liability</h2>
          <p className="mt-3 leading-relaxed text-muted">
            To the fullest extent permitted by law, LabTrans and its developer
            are not liable for indirect, incidental or consequential damages, or
            for lost or corrupted data, arising from your use of, or inability
            to use, the service.
          </p>
        </section>

        <section>
          <h2 className="text-2xl">9. Termination</h2>
          <p className="mt-3 leading-relaxed text-muted">
            You may stop using LabTrans at any time. We may suspend or end your
            access if you break these terms or misuse the service.
          </p>
        </section>

        <section>
          <h2 className="text-2xl">10. Changes to these terms</h2>
          <p className="mt-3 leading-relaxed text-muted">
            We may update these terms, and the date at the top of this page will
            change when we do. Continuing to use LabTrans means you accept the
            new version.
          </p>
        </section>

        <section>
          <h2 className="text-2xl">11. Contact</h2>
          <p className="mt-3 leading-relaxed text-muted">
            Questions about these terms? Reach the developer at{" "}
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
          href="/privacy"
          className="text-fg underline decoration-line underline-offset-4 transition-colors hover:decoration-fg"
        >
          Privacy Policy
        </Link>
        .
      </p>
    </main>
  );
}
