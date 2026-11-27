import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Cloud, Cog, HardDrive, Laptop } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { buttonStyles } from "@/components/ui/button";
import { Faq } from "@/features/how/faq";
import {
  FolderMock,
  PasteMock,
  ReadMock,
  SaveMock,
} from "@/features/how/step-mocks";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "How LabTrans reads a YouTube link, queues a job, and saves the videos into your Google Drive.",
};

const steps = [
  {
    title: "Paste a link",
    text: "Any YouTube video, playlist, Short or live stream. LabTrans checks the link looks right before sending anything.",
    mock: <PasteMock />,
  },
  {
    title: "We read it first",
    text: "A quick job fetches the title, thumbnail and length (and every video in a playlist), so you can confirm it's the right one.",
    mock: <ReadMock />,
  },
  {
    title: "Pick a folder",
    text: "Browse your folders as a tree, or create a new one. The preview shows exactly where the videos will land.",
    mock: <FolderMock />,
  },
  {
    title: "Watch it save",
    text: "The server downloads each video and uploads it to Drive. Progress updates live, with a result for every video.",
    mock: <SaveMock />,
  },
];

const flow = [
  { icon: Laptop, title: "You", text: "Paste a link and choose a folder." },
  {
    icon: Cloud,
    title: "LabTrans",
    text: "Sends your request and tracks the job.",
  },
  {
    icon: Cog,
    title: "Job queue",
    text: "Works through videos in the background.",
  },
  {
    icon: HardDrive,
    title: "Google Drive",
    text: "Receives the files in your folder.",
  },
];

const states = [
  { name: "Queued", text: "Waiting for its turn" },
  { name: "Active", text: "Downloading and uploading" },
  { name: "Completed", text: "All videos handled" },
  { name: "Failed", text: "Something went wrong" },
];

const faq = [
  {
    q: "Which links work?",
    a: "Videos, playlists, and Shorts from YouTube. Paste the address as it appears in your browser.",
  },
  {
    q: "Why do I have to connect Google?",
    a: "LabTrans saves files into your own Drive, so it needs your permission to write there. Sign out any time from the top right.",
  },
  {
    q: "Can I close the tab while it saves?",
    a: "Yes. The work happens on the server. Open LabTrans again in the same browser and the Downloads page picks up where it left off, because your job list is stored in that browser.",
  },
  {
    q: "Why was the first request slow?",
    a: "The server sleeps when nobody has used it for a while. The first visit wakes it up, which can take up to a minute. LabTrans shows a banner while that happens.",
  },
  {
    q: "Some videos failed. What now?",
    a: "Open Downloads, expand the job to see each video's result, and use Try again. Only the saving step is repeated.",
  },
  {
    q: "Can I cancel a download?",
    a: "Not yet. The server has no cancel option, so the X on a job only stops tracking it here.",
  },
];

export default function HowItWorksPage() {
  return (
    <main className="container-x pt-10 sm:pt-16">
      <div className="mx-auto max-w-2xl text-center">
        <Reveal>
          <h1 className="text-balance text-4xl font-medium sm:text-6xl">
            How LabTrans works
          </h1>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Four small steps, and your videos are in Drive. Here&apos;s what
            happens at each one.
          </p>
        </Reveal>
      </div>

      <ol className="mx-auto mt-16 max-w-5xl space-y-14">
        {steps.map((s, i) => (
          <li
            key={s.title}
            className="grid items-center gap-6 md:grid-cols-2 md:gap-12"
          >
            <Reveal className={i % 2 ? "md:order-2" : ""}>
              <p className="font-serif text-sm text-muted">Step {i + 1}</p>
              <h2 className="mt-1 text-3xl">{s.title}</h2>
              <p className="mt-3 leading-relaxed text-muted">{s.text}</p>
            </Reveal>
            <Reveal delay={0.1}>{s.mock}</Reveal>
          </li>
        ))}
      </ol>

      <section className="mx-auto mt-24 max-w-5xl">
        <Reveal>
          <h2 className="text-center text-3xl sm:text-4xl">
            Behind the scenes
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-3 md:grid-cols-4">
          {flow.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.08}>
              <div className="relative h-full rounded-2xl border border-line bg-surface p-5 transition-colors duration-150 hover:border-muted/60">
                <Icon className="size-6" aria-hidden />
                <h3 className="mt-4 text-lg">{title}</h3>
                <p className="mt-1 text-sm text-muted">{text}</p>
                {i < flow.length - 1 && (
                  <ArrowRight
                    className="absolute -bottom-4 left-1/2 z-10 size-5 -translate-x-1/2 rotate-90 rounded-full bg-bg text-muted md:-right-4 md:bottom-auto md:left-auto md:top-1/2 md:-translate-y-1/2 md:translate-x-0 md:rotate-0"
                    aria-hidden
                  />
                )}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14">
          <h3 className="text-center text-xl">
            Every job moves through four states
          </h3>
          <ol className="mt-5 grid gap-2 sm:grid-cols-4">
            {states.map((s, i) => (
              <li
                key={s.name}
                className="rounded-xl border border-line bg-surface px-4 py-3 text-sm"
              >
                <span className="font-medium">
                  {i + 1}. {s.name}
                </span>
                <span className="mt-0.5 block text-muted">{s.text}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      <section className="mx-auto mt-24 max-w-3xl">
        <Reveal>
          <h2 className="mb-6 text-center text-3xl sm:text-4xl">Questions</h2>
        </Reveal>
        <Reveal delay={0.08}>
          <Faq items={faq} />
        </Reveal>
      </section>

      <Reveal className="mt-16 text-center">
        <Link href="/" className={buttonStyles({ size: "lg" })}>
          Try it now <ArrowRight className="size-4" aria-hidden />
        </Link>
      </Reveal>
    </main>
  );
}
