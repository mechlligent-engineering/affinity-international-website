import "../app/Home.css";

export default function Process() {
  return (
    <section className="section process-section" id="process">

      <div className="container">

        <div className="process-header">

          <span className="section-tag">
            OUR PROCESS
          </span>

          <h2 className="section-title">
            From Initial Enquiry to Global Delivery
          </h2>

          <p className="section-description">
From enquiry to global delivery — every step is managed with precision, quality, and complete transparency.   
          </p>

        </div>


        <div className="process-image">

          <img
            src="/images/process/our-process.png"
            alt="Affinity International Manufacturing Process"
          />

        </div>

      </div>

    </section>
  );
}