import type React from "react"
import type { Metadata } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import "./globals.css"

const _inter = Inter({ subsets: ["latin"] })
const _jetbrainsMono = JetBrains_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Prakruthi R — AI/ML Engineer",
  description:
    "AI/ML Engineer at Rudra Info Solutions working on RAG systems, LLMs, Generative AI, and Python automation.",
  keywords: [
    "Prakruthi R",
    "AI/ML Engineer",
    "Generative AI",
    "RAG",
    "LLM",
    "Python",
    "LangChain",
    "C",
  ],
}

export const viewport = {
  themeColor: "#0f172a",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
