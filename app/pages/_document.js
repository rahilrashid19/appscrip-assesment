import { Html, Head, Main, NextScript } from "next/document";

/**
 * Custom Document component
 * Used to customize the HTML document structure
 * Only rendered on the server side
 */
export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* SEO Meta Tags */}
        <meta
          name="description"
          content="Discover our products - Shop the latest collection"
        />
        <meta
          name="keywords"
          content="ecommerce, shopping, products, online store"
        />
        <meta name="author" content="Appscrip" />

        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Discover Our Products" />
        <meta property="og:description" content="Shop the latest collection" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Discover Our Products" />

        {/* Google Fonts (Optional) */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
