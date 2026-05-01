import type { Metadata } from "next";
import "./globals.css";
import SmoothScroller from "./components/SmoothScroller";

export const metadata: Metadata = {
  title: "MODX Crew — Chennai's Trusted Car Crew",
  description: "Premium preowned cars, certified and ready to go. Buy, sell, finance with MODX Crew.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SmoothScroller>
          {children}
        </SmoothScroller>
      </body>
    </html>
  );
}
