"use client";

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

        <span className="section-tag">
          INDUSTRIES & CAPABILITIES
        </span>

        <h2 className="section-title industries-title">
          16+ Manufacturing Capabilities,<br />
          One Trusted Engineering Network
        </h2>

        <p className="section-description industry-subtitle">
          From agricultural machinery components and CNC machining to
          fabrication, castings, assemblies and export logistics,
          Affinity International delivers complete engineering sourcing
          solutions through one trusted manufacturing network.
        </p>

        <div className="capability-grid">

          {capabilities.map((item) => (

            <div className="capability-pill" key={item}>

              <span className="icon">
                ⚙
              </span>

              <span>{item}</span>

            </div>

          ))}

        </div>

        <a href="/products" className="btn btn-green capability-btn">
          Explore Capabilities →
        </a>

      </div>
    </section>
  );
}