import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Organic Certification Wizard",
  description: "Multi-step form for organic certification request"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th">
      <body className="min-h-screen">
        <main className="min-h-screen py-10">{children}</main>
      </body>
    </html>
  );
}
