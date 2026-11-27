import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Teja Karuku | AI / Machine Learning",
  description:
    "Portfolio of Teja Karuku — MSc Computer Science (Artificial Intelligence) student at the University of Pisa. Hands-on experience in PEFT/LoRA LLM fine-tuning, abstractive summarization, continual learning, data engineering, and high-performance computing.",
  keywords: [
    "Teja Karuku",
    "Artificial Intelligence",
    "Machine Learning",
    "PEFT LoRA",
    "Qwen2.5",
    "Continual Learning",
    "EWC",
    "O-LoRA",
    "Data Engineering",
    "Apache Parquet",
    "AVX2",
    "University of Pisa",
    "PyTorch",
  ],
  authors: [{ name: "Teja Karuku" }],
  openGraph: {
    title: "Teja Karuku | AI / Machine Learning",
    description:
      "MSc Computer Science (AI) at the University of Pisa — LLM fine-tuning, continual learning, data engineering, and high-performance ML systems.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark scroll-smooth`}
    >
      <body className="min-h-screen bg-[#06080d] text-slate-100 antialiased selection:bg-indigo-500/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
