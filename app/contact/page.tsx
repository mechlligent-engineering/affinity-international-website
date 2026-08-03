"use client";

import "./contact.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactPage() {

    return (

        <>

            <Navbar />

            {/* ================= HERO ================= */}

            <section className="contact-hero">

                <div className="contact-container">

                    <span className="contact-tag">
                        GET IN TOUCH
                    </span>

                    <h1>
                        Request a Quote
                    </h1>

                    <p>
                        Looking for reliable engineering manufacturing or sourcing
                        solutions? Share your requirements with us and our team
                        will provide the right solution tailored to your business.
                    </p>

                </div>

            </section>

            {/* ================= CONTACT ================= */}

            <section className="contact-section">

                <div className="contact-container">

                    <div className="contact-grid">

                        {/* ================= LEFT ================= */}

                        <div className="quote-form">

                            <span className="section-tag">
                                QUOTE REQUEST
                            </span>

                            <h2>
                                Tell Us About Your Requirement
                            </h2>

                            <p className="form-description">
                                Fill in the details below and our engineering
                                team will review your enquiry and respond with
                                the most suitable manufacturing solution.
                            </p>

                            <form>

                                <div className="form-grid">

                                    <div className="form-group">

                                        <label>
                                            Company Name
                                        </label>

                                        <input
                                            type="text"
                                            placeholder="Your Company"
                                        />

                                    </div>

                                    <div className="form-group">

                                        <label>
                                            Contact Person
                                        </label>

                                        <input
                                            type="text"
                                            placeholder="Full Name"
                                        />

                                    </div>

                                    <div className="form-group">

                                        <label>
                                            Email Address
                                        </label>

                                        <input
                                            type="email"
                                            placeholder="example@email.com"
                                        />

                                    </div>

                                    <div className="form-group">

                                        <label>
                                            Phone Number
                                        </label>

                                        <input
                                            type="tel"
                                            placeholder="+91 XXXXX XXXXX"
                                        />

                                    </div>

                                    <div className="form-group">

                                        <label>
                                            Country
                                        </label>

                                        <input
                                            type="text"
                                            placeholder="Country"
                                        />

                                    </div>

                                    <div className="form-group">

                                        <label>
                                            Product Category
                                        </label>

                                        <select>

                                            <option>
                                                Select Category
                                            </option>

                                            <option>
                                                Agricultural Components
                                            </option>

                                            <option>
                                                CNC Machining
                                            </option>

                                            <option>
                                                Castings
                                            </option>

                                            <option>
                                                Forgings
                                            </option>

                                            <option>
                                                Rubber Components
                                            </option>

                                            <option>
                                                Plastic Components
                                            </option>

                                            <option>
                                                Custom Manufacturing
                                            </option>

                                            <option>
                                                Other
                                            </option>

                                        </select>

                                    </div>

                                </div>

                                <div className="form-group">

                                    <label>
                                        Estimated Quantity
                                    </label>

                                    <input
                                        type="text"
                                        placeholder="Example : 1000 Pieces"
                                    />

                                </div>

                                <div className="form-group">

                                    <label>
                                        Requirement Details
                                    </label>

                                    <textarea
                                        rows={6}
                                        placeholder="Describe your product requirements..."
                                    ></textarea>

                                </div>

                                <div className="form-group">

                                    <label>
                                        Upload Drawing / PDF (Optional)
                                    </label>

                                    <input
                                        type="file"
                                    />

                                </div>

                                <button
                                    type="submit"
                                    className="submit-btn"
                                >
                                    Request a Quote
                                </button>

                            </form>

                        </div>

                        {/* ================= RIGHT ================= */}

                        <div className="contact-info">

                            <span className="section-tag">
                                CONTACT DETAILS
                            </span>

                            <h2>
                                Let's Talk
                            </h2>

                            <p>
                                Reach out directly through phone, email or visit
                                our office. We are happy to discuss your
                                manufacturing requirements.
                            </p>

                            <div className="info-item">

                                <h4>
                                    Office Phone
                                </h4>

                                <span>
                                    +91 85906 40870
                                </span>

                            </div>

                            <div className="info-item">

                                <h4>
                                    Email
                                </h4>

                                <span>
                                    info@affinityinternational.in
                                </span>

                            </div>

                            <div className="info-item">

                                <h4>
                                    Office Address
                                </h4>

                                <span>
                                    Thuravoor,
                                    Angamaly,
                                    Ernakulam District,
                                    Kerala,
                                    India
                                </span>

                            </div>

                            <div className="info-item">

                                <h4>
                                    Working Hours
                                </h4>

                                <span>
                                    Monday – Saturday
                                    <br />
                                    9:00 AM – 5:00 PM
                                </span>

                            </div>

                        </div>

                    </div>

                </div>

            </section>

            {/* ================= CTA ================= */}

            <section className="contact-cta">

                <div className="contact-container">

                    <div className="cta-box">

                        <span className="section-tag">
                            CUSTOM MANUFACTURING
                        </span>

                        <h2>
                            Need a Custom Engineered Product?
                        </h2>

                        <p>
                            Our engineering team can manufacture products based
                            on your drawings, samples and technical
                            specifications with complete quality assurance.
                        </p>

                        <a
                            href="/products"
                            className="cta-btn"
                        >
                            Explore Products
                        </a>

                    </div>

                </div>

            </section>

            <Footer />

        </>

    );

}