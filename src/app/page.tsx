import { Camel } from "@/components/camel";
import { Reveal } from "@/components/ui/reveal";
import { ExtractWorkspace } from "@/features/extract/components/extractWorkspace";
import { SupportedLinks } from "@/features/extract/components/supportedLinks";

export default function HomePage() {
  return (
    <main className="container pb-12 pt-[12vh]">
      <Reveal>
        <h1 className="flex items-center justify-center gap-4 sm:gap-5">
          <Camel />
          <span
            lang="ar"
            dir="rtl"
            className="font-arabic text-3xl sm:text-5xl font-medium tracking-normal"
          >
            أهلاً، مسافر
          </span>
        </h1>
      </Reveal>
      <Reveal className="mx-auto mt-10 max-w-3xl">
        <ExtractWorkspace supportedLinks={<SupportedLinks />} />
      </Reveal>
    </main>
  );
}
