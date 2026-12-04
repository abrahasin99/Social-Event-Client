import type { Metadata } from "next";

import "./globals.css";

import { Providers } from "@/components/Providers";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "GoodGround — Make local change happen",
  description:
    "Discover and create community service events in your local area.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
    >
      <body className="min-h-screen antialiased" suppressHydrationWarning>

        <Providers>

          <Navbar />

          <main>
            {children}
          </main>

          <Footer />

        </Providers>

      </body>
    </html>
  );
}