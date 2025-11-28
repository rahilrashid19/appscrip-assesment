import type { Metadata } from "next";
import "../app/globals.css";



export const metadata: Metadata = {
  title: "Discover Our Products | E-commerce Store",
  description:
    "Browse our extensive collection of products. Find the perfect items for you with our easy-to-use filters and sorting options.",
  keywords: ["ecommerce", "shopping", "products", "online store"],
  authors: [{ name: "Appscrip" }],
  openGraph: {
    title: "Discover Our Products",
    description: "Browse our extensive collection",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Discover Our Products",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>{children}</body>
    </html>
  );
}
