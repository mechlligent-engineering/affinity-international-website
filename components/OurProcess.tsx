"use client";

import "../app/Home.css";
import Reveal from "./Reveal";
import { useState } from "react";

export default function Process() {
  const [showImage, setShowImage] = useState(false);

  return (
    <>
      <section className="section process-section" id="process">
        <div className="container">

          <Reveal>
            <div className="process-header">

              <span className="section-tag">
                OUR PROCESS
              </span>

              <h2 className="section-title">
                From Initial Enquiry to Global Delivery
              </h2>

              <p className="section-description">
                Every stage—from supplier identification and production
                coordination to quality assurance and export logistics—is
                managed by Affinity International through one accountable
                point of contact.
              </p>

            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div
              className="process-image"
              onClick={() => setShowImage(true)}
              role="button"
              tabIndex={0}
              aria-label="View manufacturing process image larger"
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  setShowImage(true);
                }
              }}
            >

              <img
                src="/images/process/our-process.png"
                alt="Affinity International Manufacturing Process"
              />

              {/* Zoom hint */}
              <span className="process-zoom-hint">
                🔍 Tap to view larger
              </span>

            </div>
          </Reveal>

        </div>
      </section>

      {/* ================= IMAGE LIGHTBOX ================= */}

      {showImage && (
        <div
          className="process-lightbox"
          onClick={() => setShowImage(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged manufacturing process"
        >

          <button
            className="process-lightbox-close"
            onClick={() => setShowImage(false)}
            aria-label="Close enlarged image"
          >
            ×
          </button>

          <img
            src="/images/process/our-process.png"
            alt="Affinity International Manufacturing Process - enlarged"
            onClick={(e) => e.stopPropagation()}
          />

        </div>
      )}
    </>
  );
}