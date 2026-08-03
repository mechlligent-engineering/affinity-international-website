"use client";

import Link from "next/dist/client/link";
import Image from "next/image";

const features = [
  "Tractor Components",
  "Agricultural Implements",
  "Gearbox Components",
  "Transmission Parts",
  "Linkage Components",
  "Precision Ag Components",
  "OEM Spare Parts",
  "Custom Engineered Parts",
];

export default function Agricultural() {
  return (
    <section className="agriculture" id="agricultural">
      <div className="container">

        <div className="agriculture-grid">

          {/* LEFT */}

          <div className="agriculture-content">

            <span className="section-tag">
              PRIMARY SPECIALIZATION
            </span>

            <h2 className="section-title">
            Agricultural Manufacturing -
            <br />

            Our Strongest Manufacturing Segment
            </h2>

            <p className="section-description agriculture-description">
              Affinity International specializes in sourcing and manufacturing
              high-quality agricultural machinery components through a trusted
              network of certified Indian manufacturing partners. From tractor
              assemblies to precision gearbox components, we provide reliable,
              export-ready engineering solutions for OEMs across the globe.
            </p>

            <div className="feature-grid">

              {features.map((item) => (
                <div className="feature-item" key={item}>
                  <span className="feature-icon">✓</span>
                  <span>{item}</span>
                </div>
              ))}

            </div>

          <Link href="/agriculture" className="btn btn-green agri-btn">
            Discover Affinity
          </Link>

          </div>

          {/* RIGHT */}

          <div className="agriculture-image">

            <Image
              src="/images/tractor.jpg"
              alt="Agricultural Machinery"
              width={700}
              height={700}
            />

            <div className="floating-card top">
              🌍 Export to Multiple Countries
            </div>

            <div className="floating-card bottom">
              ✓ OEM Manufacturing Network
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}