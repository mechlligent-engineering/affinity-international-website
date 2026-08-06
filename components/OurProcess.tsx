import "../app/Home.css";
import Reveal from "./Reveal";

export default function Process() {
  return (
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
Every stage—from supplier identification and production coordination to quality assurance and export logistics—is managed by Affinity International through one accountable point of contact.          
          </p>

        </div>
</Reveal>
<Reveal delay={0.2}>
        <div className="process-image">

          <img
            src="/images/process/our-process.png"
            alt="Affinity International Manufacturing Process"
          />

        </div>
</Reveal>
      </div>

    </section>
  );
}