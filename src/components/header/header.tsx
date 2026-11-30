import Link from "next/link";
import Navbar from "./navbar";
import MobileMenu from "./mobileMenu";
import ThemeToggle from "./themeToggle";
import SessionMenu from "@/features/auth/components/sessionMenu";
import { Logo } from "../logo";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-muted/10 bg-bg/90 backdrop-blur">
      <div className="container max-w-7xl grid h-14 grid-cols-[1fr_auto_1fr] items-center gap-6">
        <Link
          href="/"
          aria-label="LabTrans home"
          className="justify-self-start"
        >
          <Logo />
        </Link>
        <Navbar />
        <div className="col-start-3 flex items-center gap-1 justify-self-end sm:gap-2">
          <ThemeToggle />
          <SessionMenu />
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
