import { Loader } from "@/components/ui/loader";

export default function Loading() {
  return (
    <main className="container flex justify-center pt-[20vh]">
      <Loader label="" />
    </main>
  );
}
