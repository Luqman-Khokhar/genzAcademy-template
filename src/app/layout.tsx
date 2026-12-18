import type { Metadata, Viewport } from "next";
import { Caladea, Carlito, Libre_Baskerville, Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { StoreProvider } from "@/store/StoreProvider";
import { Toaster } from "@/components/ui/Toaster";
import { site } from "@/lib/site";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});
// Certificate faces: metric-compatible stand-ins for Cambria, Calibri and Bell MT.
// Only the diploma preview uses these, so they are not preloaded on every page.
const caladea = Caladea({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-caladea", display: "swap", preload: false });
const carlito = Carlito({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-carlito", display: "swap", preload: false });
const baskerville = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-baskerville",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} – Your City`,
    template: `%s – ${site.name}`,
  },
  description:
    "Practical, hands-on computer courses in Your City: IT diplomas, web development, graphic design, MS Office and more, with diplomas you can verify online.",
  openGraph: {
    type: "website",
    siteName: site.name,
    images: [{ url: "/brand/logo-full.jpg", width: 444, height: 388, alt: site.name }],
  },
};

export const viewport: Viewport = {
  themeColor: "#2b1b6b",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const fonts = [jakarta, playfair, caladea, carlito, baskerville].map((f) => f.variable).join(" ");
  return (
    <html lang="en" className={fonts}>
      <body className="min-h-dvh" suppressHydrationWarning>
        <StoreProvider>
          {children}
          <Toaster />
        </StoreProvider>
      </body>
    </html>
  );
}
