import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/noto-naskh-arabic";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Providers } from "@/components/providers";
// import { StatusBar } from "@/components/status-bar";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "LabTrans: YouTube to Google Drive",
    template: "%s · LabTrans",
  },
  description:
    "Paste a YouTube video or playlist link and save it straight to a Google Drive folder you choose. Built for CSLabs.",
  openGraph: {
    title: "LabTrans",
    description: "Move YouTube videos to Google Drive.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#262624",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Apply a saved theme before first paint to avoid a flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("labtrans-theme");if(t)document.documentElement.dataset.theme=t}catch(e){}`,
          }}
        />
      </head>
      <body className="flex min-h-dvh flex-col">
        <Providers>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-fg"
          >
            Skip to content
          </a>
          <Header />
          <div id="main" className="flex-1">
            {children}
          </div>
          <Footer />
          {/* <StatusBar /> */}
        </Providers>
      </body>
    </html>
  );
}
