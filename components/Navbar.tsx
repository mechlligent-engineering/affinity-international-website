"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header>
      <div className="nav-wrap">

        {/* ================= BRAND ================= */}
        <Link href="/" className="brand" onClick={closeMenu}>
          <div className="brand-logo">
            <Image
              src="/logos/logo.png"
              alt="Affinity International logo"
              width={150}
              height={150}
              priority
            />
          </div>

          <div className="brand-name">
            <span className="brand-affinity">AFFINITY</span>
            <span className="brand-international">INTERNATIONAL</span>
          </div>
        </Link>


        {/* ================= NAVIGATION ================= */}
        <div className={`nav-right ${menuOpen ? "open" : ""}`}>

          <nav>
            <ul>
              <li>
                <Link href="/#home" onClick={closeMenu}>
                  Home
                </Link>
              </li>

              <li>
                <Link href="/#about" onClick={closeMenu}>
                  About
                </Link>
              </li>

              <li>
                <Link href="/#industries" onClick={closeMenu}>
                  Industries
                </Link>
              </li>

              <li>
                <Link href="/#services" onClick={closeMenu}>
                  Services
                </Link>
              </li>

              <li>
                <Link href="/#whychoose" onClick={closeMenu}>
                  Why Choose
                </Link>
              </li>
            </ul>
          </nav>


          {/* ================= CTA ================= */}
          <div className="nav-cta">
            <Link
              href="/contact"
              className="btn btn-green"
              onClick={closeMenu}
            >
              Request a Quote
            </Link>
          </div>

        </div>


        {/* ================= BURGER ================= */}
        <button
          className={`burger ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Navigation"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>

      </div>
    </header>
  );
}