import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Just for Hue",
  description: "Just for Hue",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}




