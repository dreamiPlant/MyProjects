import type { Metadata } from "next";

import { inter } from '@/app/ui/fonts'
import "./globals.css";


export const metadata: Metadata = {
  title: "Alexander-K-Portfolio",
  description: "a page showcasing some of my works",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
       <head>
        <link rel="stylesheet" href="https://use.typekit.net/yzw4gkf.css" />
      </head>
      <body
        className={`${inter.className} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
