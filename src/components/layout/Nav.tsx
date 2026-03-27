"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import styles from "./Nav.module.css";

const links = [
  { href: "/", label: "Home" },
  { href: "/agencias", label: "Para agências" },
  { href: "/empresas", label: "Para empresas" },
  { href: "/como-funciona", label: "Como funciona" },
  { href: "/tecnologia", label: "Tecnologia" },
  { href: "/contato", label: "Contato" },
];

export default function Nav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className={styles.nav}>
        <Link href="/" className={styles.logo}>
          <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
            <rect x="1" y="1" width="10" height="10" stroke="#1E6FD9" strokeWidth="1.5" />
            <rect x="15" y="1" width="10" height="10" stroke="#22D3EE" strokeWidth="1.5" fill="rgba(34,211,238,0.08)" />
            <rect x="1" y="15" width="10" height="10" stroke="#1E6FD9" strokeWidth="1.5" fill="rgba(30,111,217,0.08)" />
            <rect x="15" y="15" width="10" height="10" stroke="#4A97FF" strokeWidth="0.5" />
            <line x1="11" y1="6" x2="15" y2="6" stroke="#22D3EE" strokeWidth="0.5" />
            <line x1="6" y1="11" x2="6" y2="15" stroke="#1E6FD9" strokeWidth="0.5" />
            <line x1="20" y1="11" x2="20" y2="15" stroke="#22D3EE" strokeWidth="0.5" />
            <line x1="11" y1="20" x2="15" y2="20" stroke="#4A97FF" strokeWidth="0.5" />
          </svg>
          <span className={styles.wordmark}>
            HALLAS<em>.</em>SOFTWARE
          </span>
        </Link>

        <div className={styles.desktopLinks}>
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`${styles.navLink} ${pathname === link.href ? styles.navLinkActive : ""}`}
            >
              {link.label}
            </Link>
          ))}
          <a href="https://wa.me/5515997509313" target="_blank" rel="noopener noreferrer" className={styles.cta}>
            Falar com a gente →
          </a>
        </div>

        <button className={styles.hamburger} onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
          <span className={styles.hamburgerLine} style={{ transform: menuOpen ? "rotate(45deg) translateY(6.5px)" : "none" }} />
          <span className={styles.hamburgerLine} style={{ opacity: menuOpen ? 0 : 1 }} />
          <span className={styles.hamburgerLine} style={{ transform: menuOpen ? "rotate(-45deg) translateY(-6.5px)" : "none" }} />
        </button>
      </nav>

      {menuOpen && (
        <div className={styles.mobileMenu}>
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`${styles.mobileLink} ${pathname === link.href ? styles.mobileLinkActive : ""}`}
            >
              {link.label}
            </Link>
          ))}
          <a href="https://wa.me/5515997509313" target="_blank" rel="noopener noreferrer" className={styles.mobileCta}>
            Falar com a gente →
          </a>
        </div>
      )}
    </>
  );
}