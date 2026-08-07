"use client";

import { useState } from "react";
import "./FAQ.css";

const faqs = [
  {
    question: "What types of manufacturing projects does Affinity support?",
    answer:
      "Affinity International supports precision manufacturing, engineering sourcing, fabricated components, machined parts, assemblies, castings, forgings, and custom manufacturing projects across multiple industries.",
  },
  {
    question: "Can you work from our drawings and specifications?",
    answer:
      "Yes. We work with your drawings, technical specifications, material requirements, quantities, and quality expectations to identify suitable manufacturing solutions.",
  },
  {
    question: "How does Affinity select manufacturing suppliers?",
    answer:
      "Manufacturing partners are carefully evaluated based on technical capability, production capacity, quality systems, certifications, delivery performance, and their ability to meet your specific project requirements.",
  },
  {
    question: "How do you manage quality during production?",
    answer:
      "Quality is ensured through supplier audits, production monitoring, in-process inspections, final quality checks, and inspection reports before shipment.",
  },
  {
    question: "Can you coordinate multiple suppliers for one project?",
    answer:
      "Yes. Affinity can coordinate multiple manufacturing partners while providing you with one central point of contact throughout the project.",
  },
  {
    question: "Do you support export and international delivery?",
    answer:
      "Yes. We support export documentation, freight coordination, customs clearance assistance, shipment tracking, and international logistics to ensure smooth worldwide delivery.",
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