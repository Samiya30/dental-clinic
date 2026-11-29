import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Anuradha Dental Clinic | Dr. Anuradha Sharma - Premium Dental Care Experience",
  description: "Connected Dental Care Experience Platform for Anuradha Dental Clinic, featuring smart booking, interactive tooth mapping, anxiety comfort mode, clinical dashboard, and doctor sanctuary.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased selection:bg-sky-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
