"use client";

import "./contact.css";
import Reveal from "@/components/Reveal";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactPage() {

    return (

        <>

            <Navbar />

            {/* ================= HERO ================= */}

            <section className="contact-hero">

                <div className="contact-container">

                    <Reveal>

                        <span className="section-tag">
                            GET IN TOUCH
                        </span>

                        <h1 className="section-title contact-title">
                            Request a Quote
                        </h1>

                        <p className="section-description contact-description">
                            Looking for reliable engineering manufacturing or
                            sourcing solutions? Share your requirements with us
                            and our team will provide the right solution tailored
                            to your business.
                        </p>

                    </Reveal>

                </div>

            </section>

            {/* ================= CONTACT ================= */}

            <section className="contact-section">

                <div className="contact-container">

                    <div className="contact-grid">

                        {/* ================= LEFT ================= */}

                        <Reveal>

                            <div className="quote-form">

                                <span className="section-tag">
                                    QUOTE REQUEST
                                </span>

                                <h2 className="section-title">
                                    Tell Us About Your Requirement
                                </h2>

                                <p className="section-description form-description">
                                    Fill in the details below and our engineering
                                    team will review your enquiry and respond with
                                    the most suitable manufacturing solution.
                                </p>

                                <form>

                                    <div className="form-grid">

                                        <Reveal delay={0.05}>
                                            <div className="form-group">
                                                <label>Company Name</label>
                                                <input
                                                    type="text"
                                                    placeholder="Your Company"
                                                />
                                            </div>
                                        </Reveal>

                                        <Reveal delay={0.1}>
                                            <div className="form-group">
                                                <label>Contact Person</label>
                                                <input
                                                    type="text"
                                                    placeholder="Full Name"
                                                />
                                            </div>
                                        </Reveal>

                                        <Reveal delay={0.15}>
                                            <div className="form-group">
                                                <label>Email Address</label>
                                                <input
                                                    type="email"
                                                    placeholder="example@email.com"
                                                />
                                            </div>
                                        </Reveal>

                                        <Reveal delay={0.2}>
                                            <div className="form-group">
                                                <label>Phone Number</label>
                                                <input
                                                    type="tel"
                                                    placeholder="+91 XXXXX XXXXX"
                                                />
                                            </div>
                                        </Reveal>

                                        <Reveal delay={0.25}>
                                            <div className="form-group">
                                                <label>Country</label>
                                                <input
                                                    type="text"
                                                    placeholder="Country"
                                                />
                                            </div>
                                        </Reveal>

                                        <Reveal delay={0.3}>
                                            <div className="form-group">
                                                <label>Product Category</label>

                                                <select>

                                                    <option>Select Category</option>
                                                    <option>Agricultural Components</option>
                                                    <option>CNC Machining</option>
                                                    <option>Castings</option>
                                                    <option>Forgings</option>
                                                    <option>Rubber Components</option>
                                                    <option>Plastic Components</option>
                                                    <option>Custom Manufacturing</option>
                                                    <option>Other</option>

                                                </select>

                                            </div>
                                        </Reveal>

                                    </div>

                                    <Reveal delay={0.35}>

                                        <div className="form-group">

                                            <label>
                                                Estimated Quantity
                                            </label>

                                            <input
                                                type="text"
                                                placeholder="Example : 1000 Pieces"
                                            />

                                        </div>

                                    </Reveal>

                                    <Reveal delay={0.4}>

                                        <div className="form-group">

                                            <label>
                                                Requirement Details
                                            </label>

                                            <textarea
                                                rows={6}
                                                placeholder="Describe your product requirements..."
                                            ></textarea>

                                        </div>

                                    </Reveal>

                                    <Reveal delay={0.45}>

                                        <div className="form-group">

                                            <label>
                                                Upload Drawing / PDF (Optional)
                                            </label>

                                            <input type="file" />

                                        </div>

                                    </Reveal>

                                    <Reveal delay={0.55}>

                                        <button
                                            type="submit"
                                            className="btn btn-green"
                                        >
                                            Request a Quote
                                        </button>

                                    </Reveal>

                                </form>

                            </div>

                        </Reveal>

                        {/* ================= RIGHT ================= */}

                        <Reveal delay={0.25}>

                            <div className="contact-info">

                                <span className="section-tag">
                                    CONTACT DETAILS
                                </span>

                                <h2 className="section-title">
                                    Let's Talk
                                </h2>

                                <p className="section-description">
                                    Reach out directly through phone, email or
                                    visit our office. We are happy to discuss
                                    your manufacturing requirements.
                                </p>

                                <Reveal delay={0.3}>
                                    <div className="info-item">
                                        <h4>Office Phone</h4>
                                        <span>+91 85906 40870</span>
                                    </div>
                                </Reveal>

                                <Reveal delay={0.38}>
                                    <div className="info-item">
                                        <h4>Email</h4>
                                        <span>info@affinityinternational.in</span>
                                    </div>
                                </Reveal>

                                <Reveal delay={0.46}>
                                    <div className="info-item">
                                        <h4>Office Address</h4>
                                        <span>
                                            Thuravoor,
                                            Angamaly,
                                            Ernakulam District,
                                            Kerala,
                                            India
                                        </span>
                                    </div>
                                </Reveal>

                                <Reveal delay={0.54}>
                                    <div className="info-item">
                                        <h4>Working Hours</h4>
                                        <span>
                                            Monday – Saturday
                                            <br />
                                            9:00 AM – 5:00 PM
                                        </span>
                                    </div>
                                </Reveal>

                            </div>

                        </Reveal>

                    </div>

                </div>

            </section>
                        {/* ================= CTA ================= */}

            <section className="contact-cta">

                <div className="contact-container">

                    <Reveal>

                        <div className="cta-box">

                            <span className="section-tag">
                                CUSTOM MANUFACTURING
                            </span>

                            <h2 className="section-title">
                                Need a Custom Engineered Product?
                            </h2>

                            <p className="section-description">
                                Our engineering team can manufacture products
                                based on your drawings, samples and technical
                                specifications with complete quality assurance.
                            </p>

                            <a
                                href="/products"
                                className="btn btn-green"
                            >
                                Explore Products
                            </a>

                        </div>

                    </Reveal>

                </div>

            </section>

            <Footer />

        </>

    );

}