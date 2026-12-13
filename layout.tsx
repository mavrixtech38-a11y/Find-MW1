import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Find MW — Make every business in Malawi discoverable",
  description: "Discover businesses, products and services across Malawi.",
  applicationName: "Find MW",
  icons: { icon: "/find-mw-logo.webp" }
};
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}