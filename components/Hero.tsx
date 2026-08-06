import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-overlay"></div>

      <div className="container hero-container">

        {/* Left Side */}
        <div className="hero-panel">

          <span className="hero-eyebrow">
            ENGINEERING SOURCING • CONTRACT MANUFACTURING • GLOBAL EXPORT
          </span>

          <h1>
            One Partner for Complete Engineering
            <span>  Sourcing Solutions</span>
          </h1>

          <p>
Affinity International provides global buyers with a single, accountable sourcing and export partner backed by a trusted network of qualified Indian manufacturers. From supplier selection and production coordination to quality assurance and global delivery, every project is managed through one trusted point of contact.
          </p>

        </div>
<Reveal>
        {/* Right Side */}
        <div className="hero-buttons">

          <a href="/contact" className="btn btn-green">
            Request a Quote
          </a>

          <a href="/products" className="btn btn-outline-light">
            Explore More
          </a>

        </div>
</Reveal>
      </div>

    </section>
  );
}