import type { Metadata } from "next";
import { Inter, Bebas_Neue, Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-dm",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CR7 Experience — A Cinematic Tribute",
  description:
    "An immersive, cinematic fan tribute to Cristiano Ronaldo — the greatest of all time. Told through visuals, motion, and data.",
  metadataBase: new URL("https://cr7experience.vercel.app"),
  openGraph: {
    title: "CR7 Experience",
    description: "A cinematic Cristiano Ronaldo tribute told through motion, honours, and data.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CR7 Experience",
    description: "A cinematic Cristiano Ronaldo tribute told through motion, honours, and data.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${bebas.variable} ${cormorant.variable} ${dmSans.variable} antialiased`}
      >
        <a
          href="#main-content"
          className="sr-only z-[100] rounded-md bg-white px-3 py-2 text-black focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
