import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Khalif Cooper: Building in public",
  description: "Software engineer building Baltimore Tech Week from zero, in public."
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
