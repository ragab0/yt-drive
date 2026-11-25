import { Camel } from "@/components/camel";
import { Reveal } from "@/components/ui/reveal";
import { ExtractWorkspace } from "@/features/extract/extract-workspace";

export default function HomePage() {
  return (
    // Top-aligned with a fixed offset: the input never moves, whatever appears below it.
    <main className="container-x pb-12 pt-[12vh]">
      <Reveal>
        <h1 className="flex items-center justify-center gap-4 sm:gap-5">
          <Camel className="h-14 w-[75px] text-fg sm:h-16 sm:w-[86px]" />
          <span lang="ar" dir="rtl" className="font-arabic text-4xl font-medium tracking-normal sm:text-5xl">
            أهلاً، مسافر
          </span>
        </h1>
      </Reveal>
      <Reveal delay={0.1} className="mx-auto mt-10 max-w-3xl">
        <ExtractWorkspace />
      </Reveal>
    </main>
  );
}
