import type { Metadata } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { brand } from "@/data/site";
import "./globals.css";

const inter = localFont({ src: "../fonts/inter-latin-wght-normal.woff2", weight: "100 900", style: "normal", display: "swap", variable: "--font-inter" });
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
export const metadata: Metadata = {
  title: { default: "COSMIAN TECHNOLOGIES | Think Beyond. Build Beyond.", template: "%s | COSMIAN TECHNOLOGIES" },
  description: brand.statement,
  ...(siteUrl ? { metadataBase: new URL(siteUrl), alternates: { canonical: "/" } } : {}),
  openGraph: { type: "website", title: "COSMIAN TECHNOLOGIES", description: brand.statement, siteName: "COSMIAN TECHNOLOGIES" },
};
export default function RootLayout({ children }: Readonly<{children:React.ReactNode}>) { return <html lang="en"><body className={inter.variable}><Header/><main>{children}</main><Footer/></body></html>; }
