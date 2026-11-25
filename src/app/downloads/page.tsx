import type { Metadata } from "next";
import { ActivityList } from "@/features/download/downloads-view";
import { HistoryView } from "@/features/history/history-view";

export const metadata: Metadata = { title: "Downloads" };

export default function DownloadsPage() {
  return (
    <main className="container-x max-w-4xl pb-24 pt-10 sm:pt-14">
      <h1 className="mb-10 text-4xl sm:text-5xl">Downloads</h1>
      <ActivityList />
      <section aria-labelledby="history">
        <h2 id="history" className="mb-4 text-2xl">
          History
        </h2>
        <HistoryView />
      </section>
    </main>
  );
}
