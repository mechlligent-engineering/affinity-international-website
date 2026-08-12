"use client";

import { useState } from "react";
import Image from "next/image";
import Reveal from "./Reveal";

interface Service {
  title: string;
  short: string;
  description: string;
  image: string;
  points: string[];
}

const services: Service[] = [
  {
    title: "Engineering Sourcing",
    short: "Finding the right manufacturing partners.",
    description:
      "We identify and evaluate reliable suppliers based on your drawings, material specifications and quality requirements.",
    image: "/images/engineering.jpg",
    points: [
      "Supplier Identification",
      "Technical Evaluation",
      "RFQ Management",
    ],
  },
  {
    title: "Contract Manufacturing",
    short: "Managing end-to-end production.",
    description:
      "Complete production coordination through trusted manufacturing partners with continuous monitoring.",
    image: "/images/welding.jpg",
    points: [
      "Production Planning",
      "Vendor Coordination",
      "Cost Optimization",
    ],
  },
  {
    title: "Quality Assurance & Inspection",
    short: "Ensuring products meet expectations.",
    description:
      "Inspection at every critical stage to ensure consistency, quality and compliance before shipment.",
    image: "/images/qc.jpg",
    points: [
      "Incoming Inspection",
      "Process Inspection",
      "Final Inspection",
    ],
  },
  {
    title: "Export & Logistics",
    short: "Delivering worldwide with confidence.",
    description:
      "End-to-end export documentation, freight coordination and worldwide shipment management.",
    image: "/images/shipping.jpg",
    points: [
      "Export Documentation",
      "Freight Coordination",
      "Worldwide Delivery",
    ],
  },
];

export default function Services() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section className="services" id="services">

      <div className="container">
      <Reveal>
    <span className="section-tag">OUR SERVICES</span>

        <h2 className="section-title services-title">
          Engineering Sourcing & Manufacturing Coordination
        </h2>

        <p className="section-description services-subtitle">
          From supplier selection and engineering review to production coordination, quality assurance and worldwide export logistics, Affinity International manages every stage through one trusted point of contact.
        </p>
</Reveal>
        <div
          className="services-slider"
          onMouseLeave={() => setActive(null)}
        >
          {services.map((service, index) => (
            
            <div
              key={service.title}
              className={`service-panel ${
                active === index ? "active" : ""
              }`}
              onMouseEnter={() => setActive(index)}
            >
              <div className="panel-image">

                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width:768px) 100vw, 25vw"
                />


                <div className="panel-overlay"></div>

              </div>

              <div className="panel-content">

                <h3>{service.title}</h3>

                <p className="panel-short">
                  {service.short}
                </p>

                <div className="panel-details">

                  <p>
                    {service.description}
                  </p>

                  <ul>
                    {service.points.map((point) => (
                      <li key={point}>
                        <span>✓</span>
                        {point}
                      </li>
                    ))}
                  </ul>

                </div>

              </div>

            </div>
          ))}
        </div>

        <div className="services-footer">

          <p>
Discover how Affinity International manages every stage of your engineering sourcing journey.
          </p>

          <a href="/services" className="btn btn-green services-btn">

            Explore Our Services
          </a>

        </div>

      </div>
    </section>
  );
}