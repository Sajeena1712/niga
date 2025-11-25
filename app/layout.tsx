import type { ReactNode } from "react";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import type { Metadata } from "next";
import "../styles/fontawesome.css";


export const metadata: Metadata = {
  title: "PRIYEMS",
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-slate-900">
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
