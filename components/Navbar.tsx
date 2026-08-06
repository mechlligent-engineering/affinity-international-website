"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header>
      <div className="nav-wrap">
<Link href="/" className="brand">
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

<div className="nav-right">

  <nav>
    <ul className={menuOpen ? "open" : ""}>
      <li><Link href="/#home">Home</Link></li>
      <li><Link href="/#about">About</Link></li>
      <li><Link href="/#industries">Industries</Link></li>
      <li><Link href="/#services">Services</Link></li>
      <li><Link href="/#whychoose">Why Choose</Link></li>
    </ul>
  </nav>

  <div className="nav-cta">
    <a href="/contact" className="btn btn-green">
      Request a Quote
    </a>
  </div>

</div>

        <button
          className="burger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Navigation"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}