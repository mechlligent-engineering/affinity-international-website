"use client";

import Reveal from "./Reveal";

const capabilities = [
  "Agricultural Machinery Components",
  "OEM Manufacturing",
  "Precision Machining",
  "CNC Machining",
  "Metal Fabrication",
  "Laser Cutting",
  "Metal Castings",
  "Steel Forgings",
  "Sheet Metal Components",
  "Plastic Components",
  "Rubber Components",
  "Mechanical Assembly",
  "Quality Inspection",
  "Export Packaging",
  "Global Logistics",
];

export default function Industries() {
  return (
    <section className="industries" id="industries">
      <div className="industries-overlay"></div>

      <div className="container">
<Reveal>
        <span className="section-tag">
          INDUSTRIES & CAPABILITIES
        </span>

        <h2 className="section-title industries-title">
          Engineering Capabilities,<br />
          Delivered Through One Trusted Network
        </h2>

        <p className="section-description industry-subtitle">
Through our network of qualified manufacturing partners, Affinity International delivers engineering sourcing, manufacturing coordination, quality assurance and export solutions across multiple industrial sectors.
        </p>
</Reveal>
        <div className="capability-grid">

          {capabilities.map((item, index) => (
<Reveal
    key={item}
    delay={index * 0.05}
>
            <div className="capability-pill" key={item}>

              <span className="icon">
                ⚙
              </span>

              <span>{item}</span>

            </div>
</Reveal>
          ))}

        </div>
<Reveal>
        <a href="/products" className="btn btn-green capability-btn">
          Explore Capabilities →
        </a>
</Reveal>
      </div>
    </section>
  );
}