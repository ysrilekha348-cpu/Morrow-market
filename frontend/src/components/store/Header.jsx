import { useState } from "react";
import { Link } from "react-router-dom";
import { Show, SignInButton, UserButton } from "@clerk/react";
import { Menu, X } from "lucide-react";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="topbar">
      <Link to="/" className="brand" data-testid="brand-link" onClick={closeMenu}><span className="brand-mark">M</span> Morrow <em>market</em></Link>
      <button
        type="button"
        className="mobile-menu-toggle"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen(open => !open)}
        data-testid="mobile-menu-toggle"
      >
        {menuOpen ? <X size={21} /> : <Menu size={21} />}
      </button>
      <nav id="primary-navigation" className={menuOpen ? "primary-navigation is-open" : "primary-navigation"}>
        <a href="/#shop" data-testid="shop-nav-link" onClick={closeMenu}>Shop</a>
        <a href="/#about" data-testid="about-nav-link" onClick={closeMenu}>About</a>
        <Link to="/admin" data-testid="owner-nav-link" onClick={closeMenu}>Owner space</Link>
      </nav>
      <div className="header-actions">
        <Show when="signed-out"><SignInButton mode="redirect"><button className="text-button" data-testid="sign-in-button">Owner sign in</button></SignInButton></Show>
        <Show when="signed-in"><UserButton /></Show>
      </div>
    </header>
  );
}

export function NotFound({ what }) {
  return (
    <>
      <Header />
      <main className="success" data-testid="not-found">
        <p className="eyebrow">NOT FOUND</p>
        <h1>We couldn't find<br /><i>that {what}.</i></h1>
        <Link to="/" className="dark-button" data-testid="not-found-home">Back to the store</Link>
      </main>
    </>
  );
}

export const Loading = ({ text }) => <div className="loading">{text}</div>;
