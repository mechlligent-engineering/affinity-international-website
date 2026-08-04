import "./about.css";
import Reveal from "@/components/Reveal";
import {
  FileText,
  ClipboardCheck,
  Factory,
  BadgeDollarSign,
  CalendarCog,
  Cog,
  ShieldCheck,
  PackageCheck,
  Ship,
  Handshake
} 
from "lucide-react";
const processSteps = [
  {
    no: "01",
    title: "Customer Requirements",
    desc: "Customers share drawings, CAD files, technical specifications or product samples.",
    icon: <FileText size={28} />,
  },
  {
    no: "02",
    title: "Engineering Review",
    desc: "Our engineering team evaluates feasibility and optimizes the manufacturing approach.",
    icon: <ClipboardCheck size={28} />,
  },
  {
    no: "03",
    title: "Manufacturer Selection",
    desc: "The most suitable manufacturing partner is selected from our trusted network.",
    icon: <Factory size={28} />,
  },
  {
    no: "04",
    title: "Quotation & Approval",
    desc: "Commercial quotation is prepared and approved before production begins.",
    icon: <BadgeDollarSign size={28} />,
  },
  {
    no: "05",
    title: "Production Planning",
    desc: "Production schedules, materials and timelines are carefully planned.",
    icon: <CalendarCog size={28} />,
  },
  {
    no: "06",
    title: "Manufacturing",
    desc: "Components are manufactured using approved processes.",
    icon: <Cog size={28} />,
  },
  {
    no: "07",
    title: "Quality Inspection",
    desc: "Every product undergoes rigorous quality inspection.",
    icon: <ShieldCheck size={28} />,
  },
  {
    no: "08",
    title: "Assembly & Packaging",
    desc: "Products are assembled and securely packaged for export.",
    icon: <PackageCheck size={28} />,
  },
  {
    no: "09",
    title: "Export & Shipping",
    desc: "Export documentation and international logistics are coordinated.",
    icon: <Ship size={28} />,
  },
  {
    no: "10",
    title: "Customer Delivery",
    desc: "Products are delivered worldwide with complete documentation.",
    icon: <Handshake size={28} />,
  },
];

const cardVariants = {
  hiddenLeft: {
    opacity: 0,
    x: -60,
  },

  hiddenRight: {
    opacity: 0,
    x: 60,
  },

  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};


import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
export default function AboutPage() {
  return (
    <>
      <Navbar />

      {/* ================= HERO ================= */}

      <section className="about-hero">
        <div className="about-hero-overlay">
          <div className="about-container">
            <Reveal>

            <span className="about-eyebrow">
              ABOUT AFFINITY INTERNATIONAL
            </span>
            </Reveal>
            <Reveal delay={0.2}>

            <h1>
              Engineering Excellence.
              <br />
              Global Manufacturing Partnerships.
            </h1>
            </Reveal>
            <Reveal delay={0.4}>

            <p>
              Connecting global buyers with trusted Indian manufacturers
              through engineering sourcing, contract manufacturing
              coordination, quality assurance, and export solutions.
            </p>
            </Reveal>

          </div>
        </div>
      </section>

      {/* ================= COMPANY OVERVIEW ================= */}
<Reveal>
<section className="about-company">

  <div className="about-container about-company-grid">
    <Reveal direction="left">

    <div className="about-company-image">

      <img
        src="/images/1.jpg"
        alt="Affinity International Manufacturing"
      />

    </div>
    </Reveal>
    <Reveal direction="right">

    <div className="about-company-content">

      <span className="about-eyebrow">
        WHO WE ARE
      </span>

      <h2 className="section-title">
        Your Trusted Engineering
        Sourcing Partner
      </h2>

      <p>
        Affinity International is an India-based engineering sourcing,
        contract manufacturing coordination, and export company dedicated
        to connecting global businesses with trusted manufacturing
        capabilities across India.
      </p>

      <p>
        Rather than operating large production facilities, we act as a
        single engineering partner that manages the complete journey—from
        engineering review and manufacturer selection to production
        coordination, quality assurance, and international delivery.
      </p>

      <div className="about-highlight">

        <h3>One Partner.</h3>

        <p>Complete Manufacturing Solution.</p>

      </div>

    </div>
    </Reveal>

  </div>

</section>

</Reveal>
{/* ================= OUR FOUNDATION ================= */}

<section className="about-mvv">

    <div className="about-container">

        <div className="section-header">

            <span className="about-eyebrow">
                OUR FOUNDATION
            </span>

            <h2 className="section-title">
                Driven by Purpose & Guided by Values
            </h2>

        </div>

        <div className="about-mvv-grid">

            {/* Mission */}
            <Reveal delay={0.1}>

            <div className="about-mvv-card primary-card">

                <div className="about-card-icon">
                    🎯
                </div>

                <h3 className="card-title">Mission</h3>

                <p className="card-text">
                    To provide reliable engineering sourcing, contract
                    manufacturing coordination, and export solutions by
                    connecting global customers with trusted manufacturing
                    partners across India while delivering quality,
                    transparency, and long-term business value.
                </p>

            </div>
            </Reveal>

            {/* Vision */}
            <Reveal delay={0.2}>

            <div className="about-mvv-card primary-card">

                <div className="about-card-icon">
                    🌍
                </div>

                <h3 className="card-title">Vision</h3>

                <p className="card-text">
                    To become a trusted global engineering sourcing and
                    export partner recognized for simplifying international
                    manufacturing through dependable partnerships,
                    engineering excellence, and exceptional customer service.
                </p>

            </div>
            </Reveal>

            {/* Values */}
            <Reveal delay={0.3}>

            <div className="about-mvv-card primary-card">

                <div className="about-card-icon">
                    ⭐
                </div>

                <h3 className="card-title">Core Values</h3>

                <ul>

                    <li>Engineering Excellence</li>

                    <li>Transparency</li>

                    <li>Quality Commitment</li>

                    <li>Long-Term Partnerships</li>

                </ul>

            </div>
            </Reveal>

        </div>

    </div>

</section>

{/* ================= OUR PROCESS ================= */}
<section className="about-process">

  <div className="about-container">

    <div className="section-header">

      <span className="about-eyebrow">
        OUR PROCESS
      </span>

      <h2 className="section-title">
        From Customer Requirements to Global Delivery
      </h2>

      <p>
        Every project follows a structured engineering workflow,
        ensuring quality, transparency and reliable international delivery.
      </p>

    </div>

    <div className="timeline">

      {processSteps.map((step, index) => (
        

        <div
          key={step.no}
          className={`timeline-item ${index % 2 === 0 ? "left" : "right"}`}
        >

          <div className="timeline-card primary-card">

            <div className="timeline-icon">
              {step.icon}
            </div>

            <h3 className="card-title">
                {step.title}
            </h3>

            <p className="card-text">
                {step.desc}
            </p>

          </div>

          <div className="timeline-center">

            <div className="timeline-number">
              {step.no}
            </div>

            {index !== processSteps.length - 1 && (
              <div className="timeline-line"></div>
            )}

          </div>

        </div>

      ))}

    </div>

  </div>

</section>

{/* ================= GLOBAL PRESENCE ================= */}

<section className="about-global">

  <div className="about-container">

    <div className="section-header">

      <span className="about-eyebrow">
        GLOBAL PRESENCE
      </span>

      <h2 className="section-title">
        Connecting Global Buyers with Trusted Indian Manufacturing
      </h2>

      <p>
        We support international businesses by connecting them with reliable
        manufacturing partners, engineering expertise and seamless export
        coordination across multiple industries.
      </p>

    </div>

    <div className="global-grid">

      {/* Left */}
      <Reveal direction="left">

      <div className="global-map">

        <img
          src="/images/world-map.png"
          alt="Global Presence"
        />

        <span className="dot dot1"></span>
        <span className="dot dot2"></span>
        <span className="dot dot3"></span>
        <span className="dot dot4"></span>
        <span className="dot dot5"></span>

      </div>
      </Reveal>

      {/* Right */}
      <Reveal direction="right" delay={0.1}>
      <div className="global-content">

        <div className="global-card primary-card">

          <h3 className="card-title">
          Engineering Sourcing
          </h3>

          <p className="card-text">
            Reliable supplier identification and engineering support
            tailored to customer requirements.
          </p>

        </div>

        <div className="global-card primary-card">

          <h3 className="card-title">
            Contract Manufacturing
          </h3>

          <p className="card-text">
            Coordinating trusted manufacturing partners with complete
            production oversight.
          </p>

        </div>

        <div className="global-card primary-card">

          <h3 className="card-title">
            Quality Assurance
          </h3>

          <p className="card-text">
            Inspection, verification and compliance before every shipment.
          </p>

        </div>

        <div className="global-card primary-card">

          <h3 className="card-title">
            Worldwide Delivery
          </h3>

          <p className="card-text">
            Export documentation and international logistics managed
            from India to global customers.
          </p>

        </div>

      </div>
      </Reveal>

    </div>

  </div>

</section>




      <Footer />
    </>
  );
}