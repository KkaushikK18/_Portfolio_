import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Analytics } from "@vercel/analytics/next"
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

const portfolioUrl = "https://kaushik18portfolio.vercel.app"
const portfolioDescription =
  "Computer Science student at VIT Chennai interested in Machine Learning, Deep Learning, Generative AI, and Software Engineering. Explore my projects, research experience, and technical work."

export const metadata: Metadata = {
  metadataBase: new URL(portfolioUrl),
  title: "Kaushik Kumar | AI/ML Engineer & Software Developer",
  description: portfolioDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: portfolioUrl,
    siteName: "Kaushik Kumar — Portfolio",
    title: "Kaushik Kumar | AI/ML Engineer & Software Developer",
    description: portfolioDescription,
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Kaushik Kumar — AI/ML and software engineering portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kaushik Kumar | AI/ML Engineer & Software Developer",
    description: portfolioDescription,
    images: ["/opengraph-image.png"],
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
        </body>
    </html>
  )
}
