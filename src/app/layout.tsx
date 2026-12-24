import type { Metadata } from "next";
import Link from "next/link";
import NavScroll from "@/components/navScroll";
import { fontVars } from "./fonts";
import "./globals.css";

// Browser tab and in link previews
export const metadata: Metadata = {
  title: "Zahra Hussain Co-op Work Term Reports",
  description: "A record of every co-op work term.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
      <html lang="en" data-scroll-behavior="smooth" className={fontVars}>
      <body>
      <header className="site-nav">
        <Link href="/" className="brand">
          <span className="brand-mark" aria-hidden />
          Zahra Hussain
        </Link>
      </header>

      {children}
      <NavScroll />
      </body>
      </html>
  );
}
