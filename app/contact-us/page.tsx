"use client";

import "./contact.css";
import Reveal from "@/components/Reveal";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactUsPage() {
    return (
        <>
            <Navbar />

            {/* ==================================================
                HERO
            ================================================== */}

            <section className="contact-hero">
                <div className="contact-container">

                    <Reveal>

                        <span className="section-tag">
                            GET IN TOUCH
                        </span>

                        <h1 className="section-title contact-title">
                            Contact Us
                        </h1>

                        <p className="section-description contact-description">
                            Have a question about our engineering sourcing,
                            manufacturing or export capabilities? Get in touch
                            with Affinity International and our team will be
                            happy to assist you.
                        </p>

                    </Reveal>

                </div>
            </section>


            {/* ==================================================
                CONTACT DETAILS
            ================================================== */}

            <section className="contact-section">

                <div className="contact-container">

                    <Reveal>

                        <div className="contact-intro">

                            <span className="section-tag">
                                CONTACT AFFINITY INTERNATIONAL
                            </span>

                            <h2 className="section-title">
                                Let's Start a Conversation
                            </h2>

                            <p className="section-description">
                                Whether you have a general enquiry, want to
                                discuss our manufacturing capabilities or need
                                help identifying the right sourcing solution,
                                our team is ready to hear from you.
                            </p>

                        </div>

                    </Reveal>


                    {/* ==================================================
                        CONTACT CARDS
                    ================================================== */}

                    <div className="contact-cards">

                        {/* PHONE */}

                        <Reveal delay={0.1}>

                            <a
                                href="tel:+918590640870"
                                className="contact-card"
                            >

                                <div className="contact-icon">
                                    ☎
                                </div>

                                <div className="contact-card-content">

                                    <span className="contact-card-label">
                                        OFFICE PHONE
                                    </span>

                                    <h3>
                                        +91 85906 40870
                                    </h3>

                                    <p>
                                        Speak directly with our team
                                    </p>

                                </div>

                            </a>

                        </Reveal>


                        {/* EMAIL */}

                        <Reveal delay={0.18}>

<a
    href="https://mail.google.com/mail/?view=cm&fs=1&to=info@affinityinternational.in"
    target="_blank"
    rel="noopener noreferrer"
    className="contact-card"
>

                                <div className="contact-icon">
                                    ✉
                                </div>

                                <div className="contact-card-content">

                                    <span className="contact-card-label">
                                        EMAIL
                                    </span>

                                    <h3>
                                        info@affinityinternational.in
                                    </h3>

                                    <p>
                                        Send us your questions or enquiries
                                    </p>

                                </div>

                            </a>

                        </Reveal>


                        {/* ADDRESS */}

                        <Reveal delay={0.26}>

                            <a
                                href="https://www.google.com/maps/search/?api=1&query=Thuravoor%2C%20Angamaly%2C%20Ernakulam%20District%2C%20Kerala%2C%20India"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="contact-card"
                            >

                                <div className="contact-icon">
                                    📍
                                </div>

                                <div className="contact-card-content">

                                    <span className="contact-card-label">
                                        OFFICE ADDRESS
                                    </span>

                                    <h3>
                                        Affinity International
                                    </h3>

                                    <p>
                                        Thuravoor, Angamaly,
                                        <br />
                                        Ernakulam District, Kerala,
                                        <br />
                                        India
                                    </p>

                                </div>

                            </a>

                        </Reveal>


                        {/* WORKING HOURS */}

                        <Reveal delay={0.34}>

                            <div className="contact-card">

                                <div className="contact-icon">
                                    ◷
                                </div>

                                <div className="contact-card-content">

                                    <span className="contact-card-label">
                                        WORKING HOURS
                                    </span>

                                    <h3>
                                        Monday – Saturday
                                    </h3>

                                    <p>
                                        9:00 AM – 5:00 PM
                                    </p>

                                </div>

                            </div>

                        </Reveal>

                    </div>


                    {/* ==================================================
                        MAP / LOCATION
                    ================================================== */}

                    <Reveal delay={0.2}>

                        <div className="location-section">

                            <div className="location-content">

                                <span className="section-tag">
                                    OUR LOCATION
                                </span>

                                <h2 className="section-title">
                                    Visit Affinity International
                                </h2>

                                <p className="section-description">
Located in Thuravoor, Angamaly, Ernakulam District, Kerala, Affinity International serves clients through its engineering sourcing and manufacturing network. For office visits, please contact our team in advance to schedule an appointment.
                                </p>

                                <a
                                    href="https://www.google.com/maps/search/?api=1&query=Thuravoor%2C%20Angamaly%2C%20Ernakulam%20District%2C%20Kerala%2C%20India"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-green"
                                >
                                    Open in Google Maps →
                                </a>

                            </div>

                            <div className="location-map">

                                <iframe
                                    src="https://www.google.com/maps?q=Thuravoor%2C%20Angamaly%2C%20Ernakulam%20District%2C%20Kerala%2C%20India&output=embed"
                                    loading="lazy"
                                    title="Affinity International Location"
                                />

                            </div>

                        </div>

                    </Reveal>

                </div>

            </section>


            {/* ==================================================
                CTA
            ================================================== */}

            <section className="contact-cta">

                <div className="contact-container">

                    <Reveal>

                        <div className="cta-box">

                            <span className="section-tag">
                                ENGINEERING SOURCING
                            </span>

                            <h2 className="section-title">
                                Have a Project in Mind?
                            </h2>

                            <p className="section-description">
                                Looking for a reliable engineering sourcing,
                                manufacturing or export partner? Tell us about
                                your requirements and our team will help identify
                                the right solution.
                            </p>

                            <a
                                href="/contact"
                                className="btn btn-green"
                            >
                                Request a Quote →
                            </a>

                        </div>

                    </Reveal>

                </div>

            </section>


            <Footer />

        </>
    );
}