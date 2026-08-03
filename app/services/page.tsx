"use client";

import "./services.css";

import {
    FaCogs,
    FaIndustry,
    FaClipboardCheck,
    FaShippingFast,
    FaSearch,
    FaShieldAlt,
    FaTasks,
    FaGlobeAmericas,
} from "react-icons/fa";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FAQ from "@/components/FAQ";


const services = [

    {
        title: "Engineering Sourcing",

        image: "/images/services/engineering.jpg",

        icon: <FaCogs />,

        description:
            "Finding the right manufacturing partner is critical to product success. Our engineering sourcing team identifies, evaluates, and connects you with qualified suppliers capable of meeting your technical, quality, and commercial requirements.",

        points: [
            "Supplier Identification",
            "Supplier Evaluation",
            "RFQ Management",
            "Technical Consultation"
        ]
    },

    {
        title: "Contract Manufacturing",

        image: "/images/services/manufacturing.jpg",

        icon: <FaIndustry />,

        description:
            "We manage every stage of production by coordinating with trusted manufacturing partners, ensuring efficient execution, controlled costs, and consistent product quality throughout the manufacturing process.",

        points: [
            "Production Planning",
            "Vendor Coordination",
            "Manufacturing Oversight",
            "Cost Optimization"
        ]
    },

    {
        title: "Quality Assurance & Inspection",

        image: "/images/services/quality.jpg",

        icon: <FaClipboardCheck />,

        description:
            "Quality is verified at every critical stage of production through systematic inspections and documented quality control procedures, ensuring products consistently meet customer expectations.",

        points: [
            "Incoming Inspection",
            "Process Inspection",
            "Final Inspection",
            "Quality Documentation"
        ]
    },

    {
        title: "Export & Logistics",

        image: "/images/services/logistics.jpg",

        icon: <FaShippingFast />,

        description:
            "From export documentation to shipment coordination, we manage the complete logistics process to ensure your products are delivered efficiently, securely, and on schedule worldwide.",

        points: [
            "Export Documentation",
            "Freight Coordination",
            "Customs Support",
            "Shipment Tracking"
        ]
    }

];

export default function ServicesPage() {


  return (
    <>
      <Navbar />

      {/* ================= HERO ================= */}

<section className="services-hero">

    <div className="services-hero-overlay">

        <div className="services-container">

            <span className="services-eyebrow">
                ENGINEERING & MANUFACTURING
            </span>

            <h1>
                Engineering & Manufacturing
                <br />
                Services
            </h1>

            <p>
                From engineering sourcing and supplier selection to
                manufacturing, quality assurance and worldwide delivery,
                Affinity International manages every stage of your
                manufacturing journey with precision, reliability and
                complete transparency.
            </p>

            <div className="services-hero-buttons">

                <a href="/contact" className="btn-primary">
                    Request a Quote
                </a>

                <a href="#process" className="btn-secondary">
                    Explore Our Process
                </a>

            </div>

        </div>

    </div>

</section>


{/* ================= WHY AFFINITY ================= */}

<section className="before-production">

    <div className="services-container">

        <div className="before-grid">

            <div className="before-image">

                <img
                    src="/images/services/why-affinity-flow.png"
                    alt="Why Choose Affinity"
                />

            </div>

            <div className="before-content">

                <span className="section-tag">
                    WHY AFFINITY
                </span>

                <p>
                    Every successful manufacturing project begins with the
                    right partner. At Affinity International, we combine
                    engineering expertise, a trusted manufacturing network,
                    and end-to-end project management to deliver reliable,
                    high-quality solutions from concept to global delivery.
                </p>

            </div>

        </div>

    </div>

</section>



{/* ================= CUSTOMER CONCERNS ================= */}

<section className="concerns-section">

    <div className="services-container">

        <div className="concerns-grid">

            {/* ================= LEFT SIDE ================= */}

            <div className="concerns-content">

                <div className="concerns-heading">

                    <span className="section-tag">
                        YOUR CONCERNS, OUR SOLUTIONS
                    </span>

                    <h2>
                        Worried About
                        <br />
                        Manufacturing in India?
                    </h2>

                    <p>
                        Finding the right supplier and managing production from
                        another country can bring uncertainty. Affinity helps make
                        the process clear, reliable, and easier to manage.
                    </p>

                </div>


                {/* 2 × 2 CONCERN GRID */}

                <div className="concerns-list">

                    <div className="concern-item">

                        <div className="concern-icon">
                            <FaSearch />
                        </div>

                        <div className="concern-text">

                            <h3>
                                Finding the Right Supplier
                            </h3>

                            <p>
                                How do I know the manufacturer is capable and reliable?
                            </p>

                        </div>

                    </div>


                    <div className="concern-item">

                        <div className="concern-icon">
                            <FaShieldAlt />
                        </div>

                        <div className="concern-text">

                            <h3>
                                Ensuring Product Quality
                            </h3>

                            <p>
                                Who makes sure my products meet the required specifications?
                            </p>

                        </div>

                    </div>


                    <div className="concern-item">

                        <div className="concern-icon">
                            <FaTasks />
                        </div>

                        <div className="concern-text">

                            <h3>
                                Managing Production
                            </h3>

                            <p>
                                How do I coordinate suppliers and keep production on track?
                            </p>

                        </div>

                    </div>


                    <div className="concern-item">

                        <div className="concern-icon">
                            <FaGlobeAmericas />
                        </div>

                        <div className="concern-text">

                            <h3>
                                Handling Export & Delivery
                            </h3>

                            <p>
                                Who takes care of documentation, shipping, and delivery?
                            </p>

                        </div>

                    </div>

                </div>

            </div>


            {/* ================= RIGHT SIDE ================= */}

            <div className="concerns-visual">

                <img
                    src="/images/services/affinity-manufacturing-journey.png"
                    alt="Manufacturing journey from product requirements to global delivery"
                />

                <div className="visual-caption">

                    <span className="caption-line"></span>

                </div>

            </div>

        </div>

    </div>

</section>


{/* ================= CORE SERVICES ================= */}

<section className="services-section">

    {/* Optional background artwork */}
    <div className="services-bg-image"></div>

    <div className="services-container">

        <div className="services-orbit">

            {/* Decorative orbit rings */}
            <div className="services-ring ring-one"></div>
            <div className="services-ring ring-two"></div>


            {/* ================= CENTER CONTENT ================= */}

            <div className="services-center">

                <span className="section-tag">
                    OUR CORE SERVICES
                </span>

            <h2>
                <span>Everything You Need,</span>
                <span>One Partner</span>
            </h2>


            </div>


            {/* ================= SERVICE CARDS ================= */}

            {services.map((service, index) => (

                <article
                    key={service.title}
                    className={`orbit-service-card orbit-card-${index + 1}`}
                >

                    {/* IMAGE */}

                    <div className="orbit-card-image">

                        <img
                            src={service.image}
                            alt={service.title}
                        />

                        <span className="orbit-card-number">
                            {String(index + 1).padStart(2, "0")}
                        </span>

                    </div>


                    {/* CONTENT */}

                    <div className="orbit-card-content">

                        <div className="orbit-card-title">

                            <div className="orbit-card-icon">
                                {service.icon}
                            </div>

                            <h3>
                                {service.title}
                            </h3>

                        </div>


                        {/* Points visible normally */}

                        <ul className="orbit-card-points">

                            {service.points.map((point) => (

                                <li key={point}>
                                    {point}
                                </li>

                            ))}

                        </ul>


                        {/* Description appears on hover */}

                        <p className="orbit-card-description">
                            {service.description}
                        </p>

                    </div>

                </article>

            ))}

        </div>

    </div>

</section>



{/* ================= PROCESS ================= */}

<section className="process-section">

    <div className="services-container">

        <div className="section-heading">

            <span className="section-tag">
                HOW WE WORK
            </span>

            <h2>
                Engineering & Manufacturing Solutions
            </h2>

            <p>
                From supplier sourcing to international delivery, Affinity International provides end-to-end manufacturing solutions that help businesses reduce complexity, maintain quality, and deliver products with confidence.
            </p>

        </div>

        {/* Top Row */}

        <div className="process-row">

            <div className="process-card">
                <div className="icon">📄</div>
                <h3>Share Requirements</h3>
                <p>Tell us your product specifications and business needs.</p>
            </div>

            <div className="arrow">→</div>

            <div className="process-card">
                <div className="icon">⚙️</div>
                <h3>Engineering Review</h3>
                <p>Our experts evaluate drawings and manufacturing feasibility.</p>
            </div>

            <div className="arrow">→</div>

            <div className="process-card">
                <div className="icon">🏭</div>
                <h3>Supplier Selection</h3>
                <p>We choose the most suitable manufacturing partners.</p>
            </div>

            <div className="arrow">→</div>

            <div className="process-card">
                <div className="icon">💰</div>
                <h3>Quotation</h3>
                <p>Receive transparent pricing and project planning.</p>
            </div>

        </div>

        <div className="process-turn">
            ↓
        </div>

        {/* Bottom Row */}

        <div className="process-row reverse">

            <div className="process-card">
                <div className="icon">🛠️</div>
                <h3>Manufacturing</h3>
                <p>Production begins with continuous project monitoring.</p>
            </div>

            <div className="arrow">←</div>

            <div className="process-card">
                <div className="icon">✅</div>
                <h3>Quality Inspection</h3>
                <p>Products undergo strict quality control before dispatch.</p>
            </div>

            <div className="arrow">←</div>

            <div className="process-card">
                <div className="icon">🚢</div>
                <h3>Export & Logistics</h3>
                <p>We manage documentation and international shipping.</p>
            </div>

            <div className="arrow">←</div>

            <div className="process-card">
                <div className="icon">📦</div>
                <h3>Delivery</h3>
                <p>Your products arrive safely and on schedule.</p>
            </div>

        </div>

    </div>

</section>







{/* ================= INDUSTRIES ================= */}

<section className="industries-section">

    <div className="services-container">

        <div className="section-heading">

            <span className="section-tag">
                INDUSTRIES WE SERVE
            </span>

            <h2>
                Engineering Solutions Across
                Diverse Industries
            </h2>

            <p>
                Our engineering expertise, manufacturing network and quality-driven
                approach enable us to support businesses across multiple industries
                with reliable sourcing, production and global delivery solutions.
            </p>

        </div>

        <div className="industries-grid">

            <div className="industry-card">
                <img src="/images/industries/agriculture.jpg" alt="Agriculture" />
                <div className="industry-overlay">
                    <h3>Agriculture</h3>
                    <p>
                        Reliable engineering and manufacturing solutions for
                        agricultural machinery, equipment and precision components.
                    </p>
                </div>
            </div>

            <div className="industry-card">
                <img src="/images/industries/automotive.jpg" alt="Automotive" />
                <div className="industry-overlay">
                    <h3>Automotive</h3>
                    <p>
                        Supporting automotive manufacturers with precision
                        components, sourcing and quality assurance.
                    </p>
                </div>
            </div>

            <div className="industry-card">
                <img src="/images/industries/marine.jpg" alt="Marine" />
                <div className="industry-overlay">
                    <h3>Marine</h3>
                    <p>
                        Engineering support and manufacturing solutions for
                        marine, offshore and shipbuilding applications.
                    </p>
                </div>
            </div>

            <div className="industry-card">
                <img src="/images/industries/industrial.jpg" alt="Industrial Equipment" />
                <div className="industry-overlay">
                    <h3>Industrial Equipment</h3>
                    <p>
                        High-quality components and manufacturing support for
                        industrial machinery and production systems.
                    </p>
                </div>
            </div>

            <div className="industry-card">
                <img src="/images/industries/construction.jpg" alt="Construction" />
                <div className="industry-overlay">
                    <h3>Construction</h3>
                    <p>
                        Durable engineered components for heavy construction
                        equipment and infrastructure projects.
                    </p>
                </div>
            </div>

            <div className="industry-card">
                <img src="/images/industries/energy.jpg" alt="Energy" />
                <div className="industry-overlay">
                    <h3>Energy</h3>
                    <p>
                        Engineering and manufacturing support for power,
                        renewable energy and industrial applications.
                    </p>
                </div>
            </div>

            <div className="industry-card">
                <img src="/images/industries/oem.jpg" alt="OEM Manufacturing" />
                <div className="industry-overlay">
                    <h3>OEM Manufacturing</h3>
                    <p>
                        Complete sourcing, manufacturing and project support
                        for OEM products and assemblies.
                    </p>
                </div>
            </div>

            <div className="industry-card">
                <img src="/images/industries/heavy-equipment.jpg" alt="Heavy Equipment" />
                <div className="industry-overlay">
                    <h3>Heavy Equipment</h3>
                    <p>
                        Manufacturing solutions for heavy machinery, mining
                        equipment and material handling systems.
                    </p>
                </div>
            </div>

        </div>

    </div>

</section>


{/* ================= SOURCING COMPARISON ================= */}

<section className="comparison-section">

    <div className="comparison-container">

        {/* Heading */}
        <div className="comparison-heading">

            <span className="section-tag">
                THE AFFINITY ADVANTAGE
            </span>

            <h2>
                A Smarter Way to Source
            </h2>

            <p>
                Compare different sourcing approaches and see how Affinity
                simplifies manufacturing through one coordinated partnership.
            </p>

        </div>


        {/* Comparison Table */}
        <div className="comparison-table-wrapper">

            <div className="comparison-table">

                {/* ================= HEADER ================= */}

                <div className="comparison-row comparison-header">

                    <div className="comparison-feature">
                        What You Need
                    </div>

                    <div className="comparison-option">
                        <span className="comparison-number">01</span>

                        <h3>Direct Factory</h3>

                        <p>
                            Work directly with individual manufacturers
                        </p>
                    </div>

                    <div className="comparison-option">
                        <span className="comparison-number">02</span>

                        <h3>Own Procurement</h3>

                        <p>
                            Build and manage an internal sourcing team
                        </p>
                    </div>

                    <div className="comparison-option affinity-option">

                        <span className="affinity-badge">
                            INTEGRATED PARTNER
                        </span>

                        <span className="comparison-number">03</span>

                        <h3>Affinity International</h3>

                        <p>
                            One partner across the manufacturing journey
                        </p>

                    </div>

                </div>


                {/* ================= ROW 1 ================= */}

                <div className="comparison-row">

                    <div className="comparison-feature">
                        Supplier Identification
                    </div>

                    <div className="comparison-value">
                        You manage
                    </div>

                    <div className="comparison-value">
                        Internal team
                    </div>

                    <div className="comparison-value affinity-value">
                        <span className="comparison-check">✓</span>
                        Included
                    </div>

                </div>


                {/* ================= ROW 2 ================= */}

                <div className="comparison-row">

                    <div className="comparison-feature">
                        Supplier Evaluation
                    </div>

                    <div className="comparison-value">
                        You manage
                    </div>

                    <div className="comparison-value">
                        Internal team
                    </div>

                    <div className="comparison-value affinity-value">
                        <span className="comparison-check">✓</span>
                        Included
                    </div>

                </div>


                {/* ================= ROW 3 ================= */}

                <div className="comparison-row">

                    <div className="comparison-feature">
                        Engineering Coordination
                    </div>

                    <div className="comparison-value">
                        You coordinate
                    </div>

                    <div className="comparison-value">
                        Internal team
                    </div>

                    <div className="comparison-value affinity-value">
                        <span className="comparison-check">✓</span>
                        Included
                    </div>

                </div>


                {/* ================= ROW 4 ================= */}

                <div className="comparison-row">

                    <div className="comparison-feature">
                        Quality Inspection
                    </div>

                    <div className="comparison-value">
                        Arrange separately
                    </div>

                    <div className="comparison-value">
                        Internal team
                    </div>

                    <div className="comparison-value affinity-value">
                        <span className="comparison-check">✓</span>
                        Included
                    </div>

                </div>


                {/* ================= ROW 5 ================= */}

                <div className="comparison-row">

                    <div className="comparison-feature">
                        Multi-Vendor Coordination
                    </div>

                    <div className="comparison-value">
                        Complex to manage
                    </div>

                    <div className="comparison-value">
                        Managed internally
                    </div>

                    <div className="comparison-value affinity-value">
                        <span className="comparison-check">✓</span>
                        One point of contact
                    </div>

                </div>


                {/* ================= ROW 6 ================= */}

                <div className="comparison-row">

                    <div className="comparison-feature">
                        Export &amp; Logistics
                    </div>

                    <div className="comparison-value">
                        Varies by supplier
                    </div>

                    <div className="comparison-value">
                        Internal team
                    </div>

                    <div className="comparison-value affinity-value">
                        <span className="comparison-check">✓</span>
                        Coordinated
                    </div>

                </div>


                {/* ================= ROW 7 ================= */}

                <div className="comparison-row">

                    <div className="comparison-feature">
                        Local Manufacturing Support
                    </div>

                    <div className="comparison-value">
                        Limited
                    </div>

                    <div className="comparison-value">
                        Requires local presence
                    </div>

                    <div className="comparison-value affinity-value">
                        <span className="comparison-check">✓</span>
                        On-ground support
                    </div>

                </div>

            </div>

        </div>
        {/* ================= COMPARISON CONCLUSION ================= */}

<div className="comparison-conclusion">

    <div className="comparison-step">
        <span>01</span>
        <strong>Share Your Requirement</strong>
    </div>

    <div className="comparison-flow-arrow">
        →
    </div>

    <div className="comparison-step">
        <span>02</span>
        <strong>We Handle the Rest</strong>
    </div>

    <div className="comparison-flow-arrow">
        →
    </div>

    <div className="comparison-step">
        <span>03</span>
        <strong>Receive Your Product</strong>
    </div>

</div>

    </div>

</section>


{/* ================= MANUFACTURING NETWORK ================= */}

<section className="network-section">

    <div className="services-container">

        <div className="network-grid">

            {/* ================= LEFT CONTENT ================= */}

            <div className="network-content">

                <span className="section-tag">
                    OUR MANUFACTURING NETWORK
                </span>

                <h2>
                    Connected to the
                    <br />
                    Right Capabilities
                </h2>

                <p className="network-intro">
                    Through established manufacturing relationships across India,
                    Affinity connects each project with suppliers suited to its
                    technical, quality, and production requirements.
                </p>


                {/* CAPABILITIES */}

                <div className="network-capabilities">

                    <span>Precision Manufacturing</span>
                    <span>CNC Machining</span>
                    <span>Fabrication</span>
                    <span>Assembly</span>
                    <span>Component Manufacturing</span>
                    <span>Quality Inspection</span>

                </div>


                {/* SMALL SUPPORT LINE */}

                <div className="network-note">

                    <div className="network-note-icon">
                        ✓
                    </div>

                    <p>
                        The right manufacturing capability,
                        selected for every project.
                    </p>

                </div>

            </div>


            {/* ================= RIGHT VISUAL ================= */}

            <div className="network-visual">

                {/* Decorative background circles */}

                <div className="network-circle network-circle-one"></div>
                <div className="network-circle network-circle-two"></div>


                {/* MAP */}

                <div className="network-map">

                    <img
                        src="/images/services/india-network.png"
                        alt="Affinity International manufacturing network across India"
                    />


                    {/* NETWORK POINTS */}

                    <span className="network-point point-1"></span>
                    <span className="network-point point-2"></span>
                    <span className="network-point point-3"></span>
                    <span className="network-point point-4"></span>
                    <span className="network-point point-5"></span>
                    <span className="network-point point-6"></span>


                    {/* CONNECTION LINES */}

                    <svg
                        className="network-lines"
                        viewBox="0 0 430 500"
                        preserveAspectRatio="none"
                    >
                        {/* center → north */}
                        <path d="M185 240 Q170 180 155 125" />

                        {/* center → west */}
                        <path d="M185 240 Q125 240 77 240" />

                        {/* center → west-central */}
                        <path d="M185 240 Q145 270 120 295" />

                        {/* center → east */}
                        <path d="M185 240 Q235 230 284 240" />

                        {/* center → south-west */}
                        <path d="M185 240 Q150 310 133 365" />

                        {/* center → south */}
                        <path d="M185 240 Q170 340 163 415" />
                    </svg>


                    {/* CENTER BADGE */}

                    <div className="network-center-badge">

                        <strong>Affinity</strong>

                        <span>
                            Manufacturing Network
                        </span>

                    </div>

                </div>

            </div>

        </div>

    </div>

</section>

{/* ================= FAQ ================= */}
<FAQ />
      <Footer />
    </>
  );
}