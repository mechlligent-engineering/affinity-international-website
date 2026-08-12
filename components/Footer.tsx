import {
  FiArrowRight,
  FiPhone,
  FiMail,
  FiMapPin,
  FiGlobe,
} 

from "react-icons/fi";
import Image from "next/image";
export default function Footer() {
  return (
    <footer className="footer">

      {/* ================= CTA ================= */}

      <section className="footer-cta">

        <div className="container">

          <h2 className="section-title footer-cta-title">Ready to Get Started?</h2>

          <p className="section-description footer-cta-description">
Partner with Affinity International for engineering sourcing, manufacturing coordination, quality assurance and global export solutions—all managed through one trusted point of contact.          
          </p>

          <div className="cta-buttons">

            <a href="/contact" className="btn btn-outline-light footer-btn">
              Request a Quote
              <FiArrowRight />
            </a>

            <a href="/contact-us" className="btn btn-outline-light footer-btn">
              Contact Us
            </a>

          </div>

        </div>

      </section>

      {/* ================= MAIN FOOTER ================= */}

      <section className="footer-main">

        <div className="container">

          <div className="footer-grid">

            {/* LEFT */}

            <div className="footer-company">

              <div className="footer-logo">

              <Image
                src="/logos/logo1.png"
                alt="Affinity International"
                width={230}
                height={70}
              />

            </div>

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

            </div>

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

            {/* CONTACT */}

<div>

  <h4>Contact</h4>

  <div className="footer-contact">

    <p>
      <FiMail />
<a
    href="https://mail.google.com/mail/?view=cm&fs=1&to=info@affinityinternational.in"
    target="_blank"
    rel="noopener noreferrer"
>
        Info@aiglobalsourcing.com
      </a>
    </p>

    <p>
      <FiPhone />
      <a href="tel:+918590640870">
        +91-8590640870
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