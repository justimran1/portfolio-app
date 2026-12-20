import Header from "./Header.jsx";
import Footer from "./Footer.jsx";

export default function SiteLayout({ children }) {
  return (
    <div className="site-frame">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content" className="site-main">{children}</main>
      <Footer />
    </div>
  );
}
