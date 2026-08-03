import Image from "next/image";
import Link from "next/link";


export default function About() {
  return (
    <section className="about" id="about">

      <div className="container">

        <div className="about-images">

    <div className="image-main">

        <Image
          src="/images/1.jpg"
          alt="Manufacturing Facility"
          width={550}
          height={650}
        />

        <div className="about-badge">
            <span className="badge-number">1</span>

            <div>
                <strong>Partner</strong>
                <p>End-to-End Manufacturing</p>
            </div>
        </div>

        <div className="floating-image">

            <Image
              src="/images/2.jpg"
              alt="Precision Engineering"
              width={240}
              height={170}
            />

        </div>

    </div>

</div>

        <div className="about-content">

          <span className="eyebrow">
            ABOUT AFFINITY INTERNATIONAL
          </span>

          <h2>
            Your Trusted Engineering Sourcing & Manufacturing Partner
          </h2>

          <p>
            Rather than operating as a traditional manufacturer, Affinity
            International works with a trusted network of specialized
            manufacturers across India. We manage supplier selection,
            production coordination, quality assurance, assembly, export
            documentation, and international logistics while serving industries
            worldwide with a strong focus on agricultural machinery and
            precision engineering components.
          </p>


          <Link href="/about" className="btn btn-green">
            Discover Affinity
          </Link>

        </div>

      </div>

    </section>
  );
}