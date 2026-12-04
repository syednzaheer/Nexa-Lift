import type { Metadata } from "next";
import "./globals.css";
import { Header, Footer } from "@/components/site-shell";
import { MotionRoot } from "@/components/motion";

export const metadata: Metadata = {
  metadataBase: new URL("https://nexalift.example"),
  title: { default: "NexaLift — Your Business Growth & Execution Partner", template: "%s | NexaLift" },
  description: "From your first idea to a business built to grow. NexaLift connects strategy, technology and execution for founders and growing businesses.",
  openGraph: { title: "NexaLift — We Build. We Promote. You Grow.", description: "Your business growth and execution partner.", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-scroll-behavior="smooth"><body><MotionRoot /><a className="skip-link" href="#main">Skip to content</a><Header />{children}<Footer /></body></html>;
}
