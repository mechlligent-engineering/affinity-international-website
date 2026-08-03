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
            Partner with Affinity International for engineering sourcing, qualified manufacturing, quality assurance and global export support—all through one trusted point of contact.
          </p>

          <div className="cta-buttons">

            <a href="/contact" className="btn btn-outline-light footer-btn">
              Request a Quote
              <FiArrowRight />
            </a>

            <a href="/contact" className="btn btn-outline-light footer-btn">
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
                India's trusted engineering sourcing and manufacturing
                partner. We connect global buyers with qualified Indian
                manufacturers through one accountable engineering network.
              </p>

              <div className="country-tags">

                <span><FiGlobe /> Europe</span>
                <span><FiGlobe /> Canada</span>
                <span><FiGlobe /> Australia</span>
                <span><FiGlobe /> Middle East</span>
                <span><FiGlobe /> Africa</span>
                <span><FiGlobe /> SE Asia</span>

              </div>

            </div>

            {/* COMPANY */}

            <div>

              <h4>Company</h4>

              <ul>

                <li><a href="/about">About Us</a></li>
                <li><a href="/process">Our Process</a></li>
                <li><a href="/quality">Quality Assurance</a></li>
                <li><a href="/export">Global Export</a></li>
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
                  Info@aiglobalsourcing.com
                </p>

                <p>
                  <FiPhone />
                  +91-8590640870
                </p>

                <p>
                  <FiMapPin />
                  Affinity International Thuravoor, Angamaly
                  Ernakulam Dist
                  Kerala-683 572
                  India.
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