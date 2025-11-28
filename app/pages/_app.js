import "../styles/globals.css";

/**
 * Custom App component that wraps all pages
 * This is where you import global CSS and add providers
 */
function MyApp({ Component, pageProps }) {
  return <Component {...pageProps} />;
}

export default MyApp;
