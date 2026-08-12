import {
  FiArrowRight,
  FiPhone,
  FiMail,
  FiMapPin,
  FiGlobe,
} 

from "react-icons/fi";
import Image from "next/image";
import Reveal from "./Reveal";

export default function Footer() {
  return (
    <footer className="footer">

      {/* ================= CTA ================= */}

      <section className="footer-cta">

        <div className="container">
<Reveal>
          <h2 className="section-title footer-cta-title">Ready to Get Started?</h2>
</Reveal>
<Reveal>
          <p className="section-description footer-cta-description">
Partner with Affinity International for engineering sourcing, manufacturing coordination, quality assurance and global export solutions—all managed through one trusted point of contact.          
          </p>
</Reveal><Reveal>
          <div className="cta-buttons">

            <a href="/contact" className="btn btn-outline-light footer-btn">
              Request a Quote
              <FiArrowRight />
            </a>

            <a href="/contact-us" className="btn btn-outline-light footer-btn">
              Contact Us
            </a>

          </div>
</Reveal>
        </div>

      </section>

      {/* ================= MAIN FOOTER ================= */}

      <section className="footer-main">

        <div className="container">

          <div className="footer-grid">

            {/* LEFT */}

            <div className="footer-company">
<Reveal>
              <div className="footer-logo">

              <Image
                src="/logos/logo1.png"
                alt="Affinity International"
                width={230}
                height={70}
              />

            </div>
</Reveal>
<Reveal>
              <p className="section-description footer-company-description">
Engineering sourcing, manufacturing coordination and export solutions delivered through a trusted network of qualified Indian manufacturing partners.
              </p>

              <div className="country-tags">

                <span><FiGlobe /> Canada</span>
                <span><FiGlobe /> Australia</span>
                <span><FiGlobe /> Middle East</span>
                <span><FiGlobe /> SE Asia</span>
                <span><FiGlobe /> New Zealand</span>
                <span><FiGlobe /> China</span>


              </div>
</Reveal>
            </div>
<Reveal>
            {/* COMPANY */}

            <div>

              <h4>Company</h4>

              <ul>

                <li><a href="/#about">About Us</a></li>
                <li><a href="/#process">Our Process</a></li>
                <li><a href="/#services">Services</a></li>
                <li><a href="/products">Products</a></li>
                <li><a href="/contact">Contact</a></li>

              </ul>

            </div>
</Reveal>
<Reveal>
            {/* Products */}

            <div>

              <h4>Products</h4>

              <ul>

                <li><a href="/products">Sand Castings</a></li>
                <li><a href="/products">CNC Machined Components</a></li>
                <li><a href="/products">Forged Components</a></li>
                <li><a href="/products">Sheet Metal Parts</a></li>
                <li><a href="/products">Agricultural Equipment</a></li>

              </ul>

            </div>
</Reveal>
            {/* CONTACT */}
<Reveal>
<div>

  <h4>Contact</h4>

  <div className="footer-contact">

    <p>
      <FiMail />
<a
    href="https://mail.google.com/mail/?view=cm&fs=1&to=jjimexbiz@gmail.com"
    target="_blank"
    rel="noopener noreferrer"
>
        jjimexbiz@gmail.com
      </a>
    </p>

    <p>
      <FiPhone />
      <a href="tel:+919037673860">
        +91-9037673860
      </a>
    </p>

<p>
  <FiMapPin />
  <a
    rel="noopener noreferrer"
  >
    <span>
      Affinity International<br />
      First Floor, 6/262, Ajitha Tower<br />
      Kottayi Puthuvassery Chengamanad Road<br />
      Puthuvassery, Chengamanad<br />
      Ernakulam, Kerala – 683585<br />
      India
    </span>
  </a>
</p>

  </div>

</div>
</Reveal>
          </div>

        </div>

      </section>

      {/* ================= BOTTOM ================= */}

      <div className="footer-bottom">

        <div className="container footer-bottom-wrap">

          <p>
            © 2026 Affinity International. All Rights Reserved.
          </p>

          <div className="footer-policy">

            <a href="/privacy">Privacy Policy</a>

            <span>|</span>

            <a href="/terms">Terms & Conditions</a>

          </div>

        </div>

      </div>

    </footer>
  );
}