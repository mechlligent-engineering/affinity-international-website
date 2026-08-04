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
            Your Gateway to Trusted
            <span>  Indian Manufacturing</span>
          </h1>

          <p>
            Affinity International connects global buyers with a trusted network
            of qualified Indian manufacturers—from engineering review and
            supplier selection through production, quality assurance, assembly,
            and worldwide export logistics.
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