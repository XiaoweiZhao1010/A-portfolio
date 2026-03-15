import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Xiaowei Zhao | Front-end Engineer & Full Stack Developer",
  description:
    "Portfolio of Xiaowei Zhao — Front-end Engineer, Full Stack Developer WIP, and life-long learner. Explore my experience, projects, and get in touch.",
  openGraph: {
    title: "Xiaowei Zhao | Front-end Engineer",
    description: "Portfolio of Xiaowei Zhao — Front-end & Full Stack Developer",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={outfit.variable}>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <Nav />
        <main className="flex-1 pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
