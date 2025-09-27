import type { Metadata } from "next";
import { Roboto } from "next/font/google"; 
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Toaster } from "sonner";

const roboto = Roboto({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Pratyoos Panta",
  description: "Personal portfolio of Pratyoos Panta showcasing projects, blogs, skills, and contact information built with Next.js.",
  keywords: ["Pratyoos Panta", "Portfolio", "Full Stack", "React", "Next.js", "Backend Projects", "Web Development"],
  openGraph: {
    title: "Pratyoos Panta",
    description: "Personal portfolio of Pratyoos Panta showcasing projects, blogs, skills, and contact information built with Next.js.",
    url: "https://pratyoos.com.np",
    siteName: "Pratyoos",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={roboto.className}>
        <Navbar />
        <main className="container mx-auto px-4">{children}</main>
        <Toaster position="top-center" />
        <Footer />
      </body>
    </html>
  );
}