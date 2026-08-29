import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { AuthProvider } from "@/context/AuthContext";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Shila's Makeover & Academy",
    template: "%s | Shila's Makeover & Academy",
  },
  description:
    "Professional makeup services, beauty treatments, and certified makeup training in Yavatmal, Maharashtra. Bridal, HD, party makeup & more.",
  keywords: [
    "makeup artist yavatmal",
    "bridal makeup",
    "hd makeup",
    "makeup academy",
    "beauty services",
    "professional makeup course",
    "hair styling",
  ],
  authors: [{ name: "Shila's Makeover & Academy" }],
  creator: "Shila's Makeover & Academy",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://shilas-makeover.vercel.app",
  ),
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Shila's Makeover & Academy",
    title: "Shila's Makeover & Academy",
    description:
      "Professional makeup services, beauty treatments, and certified makeup training in Yavatmal, Maharashtra.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Shila's Makeover & Academy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shila's Makeover & Academy",
    description:
      "Professional makeup services, beauty treatments, and certified makeup training.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${playfair.variable} font-body antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          <AuthProvider>{children}</AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
