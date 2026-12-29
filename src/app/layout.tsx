import type { Metadata } from "next";
import { Cormorant_Garamond, Mona_Sans } from "next/font/google";
import "./globals.css";
import { chef } from "@/data/site";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
});

const monaSans = Mona_Sans({
  variable: "--font-mona-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${chef.name} — ${chef.title}`,
  description:
    "Private chef for UHNW households. Michelin-trained, discreet, available for full-time placements across Europe, the US and the Gulf. Trial days arranged in your home.",
  // TODO: replace with the production domain when deployed.
  metadataBase: new URL("https://chef-portfolio.example.com"),
  openGraph: {
    title: `${chef.name} — ${chef.title}`,
    description: chef.tagline,
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${monaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ivory text-ink">
        {children}
      </body>
    </html>
  );
}
