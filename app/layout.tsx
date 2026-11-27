import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SAMADEX UGC Studio",
  description: "Create polished product videos and UGC-style content in your browser.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}