import Link from "next/link";
import { LostFolder } from "@/components/illustrations";
import { buttonStyles } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="container-x flex flex-col items-center py-16 text-center sm:py-24">
      <LostFolder className="w-64 text-fg sm:w-80" />
      <p className="mt-6 text-sm text-muted">Error 404</p>
      <h1 className="mt-6 mb-12 text-4xl sm:text-5xl">
        This page isn&apos;t exist.
      </h1>

      <Link href="/" className={buttonStyles({ size: "lg" })}>
        Back to LabTrans
      </Link>
    </main>
  );
}
