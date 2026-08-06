"use client";

import Link from "next/link";
import Image from "next/image";
import Reveal from "./Reveal";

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

          {/* ================= LEFT ================= */}

          <div className="agriculture-content">

            <Reveal>
              <span className="section-tag">
                PRIMARY SPECIALIZATION
              </span>

              <h2 className="section-title">
                Agricultural Engineering -
                <br />
                Our Core Specialization
              </h2>

              <p className="section-description agriculture-description">
                Affinity International specializes in sourcing and coordinating the manufacture of agricultural engineering components through a trusted network of qualified Indian manufacturing partners. From tractor assemblies to precision gearbox components, every project is managed with strict quality oversight and export-ready execution.
              </p>
            </Reveal>

            <div className="feature-grid">

              {features.map((item, index) => (

                <Reveal
                  key={item}
                  delay={0.15 + index * 0.06}
                >

                  <div className="feature-item">

                    <span className="feature-icon">
                      ✓
                    </span>

                    <span>{item}</span>

                  </div>

                </Reveal>

              ))}

            </div>

            <Reveal delay={0.7}>

              <Link
                href="/agriculture"
                className="btn btn-green agri-btn"
              >
                Know More
              </Link>

            </Reveal>

          </div>

          {/* ================= RIGHT ================= */}

          <div className="agriculture-image">

            <Reveal delay={0.3}>

<Image
    src="/images/tractor.jpg"
    alt="Agricultural Machinery"
    width={700}
    height={480}
    className="agriculture-img"
/>

            </Reveal>

            <Reveal delay={0.55}>

              <div className="floating-card top">
                🌍 Export to Multiple Countries
              </div>

            </Reveal>

            <Reveal delay={0.7}>

              <div className="floating-card bottom">
                ✓ OEM Manufacturing Network
              </div>

            </Reveal>

          </div>

        </div>

      </div>
    </section>
  );
}