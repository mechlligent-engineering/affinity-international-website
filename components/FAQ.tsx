"use client";

import { useState } from "react";
import "./FAQ.css";

const faqs = [
  {
    question: "What types of manufacturing projects does Affinity support?",
    answer:
      "Affinity supports a wide range of engineering and manufacturing requirements, from precision components and fabricated parts to assemblies and production-ready products across multiple industries.",
  },
  {
    question: "Can you work from our drawings and specifications?",
    answer:
      "Yes. We work with your drawings, technical specifications, material requirements, quantities, and quality expectations to identify suitable manufacturing solutions.",
  },
  {
    question: "How does Affinity select manufacturing suppliers?",
    answer:
      "Suppliers are evaluated based on manufacturing capability, technical suitability, quality standards, production capacity, and the specific requirements of your project.",
  },
  {
    question: "How do you manage quality during production?",
    answer:
      "Quality is managed through production monitoring, process inspections, final inspections, and appropriate quality documentation before products are approved for dispatch.",
  },
  {
    question: "Can you coordinate multiple suppliers for one project?",
    answer:
      "Yes. Affinity can coordinate multiple manufacturing partners while providing you with one central point of contact throughout the project.",
  },
  {
    question: "Do you support export and international delivery?",
    answer:
      "Yes. We support export documentation, freight coordination, customs requirements, shipment tracking, and international delivery.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setActiveIndex((current) => (current === index ? null : index));
  };

  return (
    <section className="faq-section">

        {/* Decorative corner images */}
<div className="faq-corner-image faq-corner-top" aria-hidden="true">
  <img
    src="/images/services/faq-top.png"
    alt=""
  />
</div>

<div className="faq-corner-image faq-corner-bottom" aria-hidden="true">
  <img
    src="/images/services/faq-bottom.png"
    alt=""
  />
</div>
      <div className="faq-container">
        <div className="faq-grid">

          {/* LEFT — FAQ LIST */}
          <div className="faq-list">
            {faqs.map((faq, index) => {
              const isActive = activeIndex === index;

              return (
                <article
                  className={`faq-item ${isActive ? "active" : ""}`}
                  key={faq.question}
                >
                  <button
                    type="button"
                    className="faq-question"
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isActive}
                  >
                    <span className="faq-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="faq-question-text">
                      {faq.question}
                    </span>

                    <span className="faq-toggle" aria-hidden="true">
                      <span className="faq-toggle-horizontal" />
                      <span className="faq-toggle-vertical" />
                    </span>
                  </button>

                  <div className="faq-answer-wrapper">
                    <div className="faq-answer">
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* RIGHT — INTRO */}
          <div className="faq-content">


            <h2>
              Questions Before
              <br />
              We Get Started?
            </h2>

            <p>
              Everything you need to know about working with Affinity —
              from sourcing and manufacturing to quality and international
              delivery.
            </p>

            <div className="faq-content-accent" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}