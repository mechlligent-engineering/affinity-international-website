"use client";

import "./terms.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";

export default function TermsPage() {
    return (
        <>
            <Navbar />

            {/* ================= HERO ================= */}
<Reveal>
            <section className="privacy-hero">

                <div className="privacy-container">

                <span className="section-tag">
                    LEGAL INFORMATION
                </span>

                        <h1 className="section-title">
                            Terms & Conditions
                        </h1>

                       <p className="section-description">
                        Please read these Terms & Conditions carefully before using the Affinity International website. By accessing or using this website, you acknowledge and agree to be bound by these Terms & Conditions.
                        </p>

                        <span className="updated">
                            Last Updated • August 2026
                        </span>

                    </div>

                

            </section>
</Reveal>
            {/* ================= CONTENT ================= */}

            <section className="privacy-content">

                <div className="privacy-container">
<Reveal>
                    <div className="privacy-box">

                        <div className="policy-block">

                            <h2>1. Acceptance of Terms</h2>

                            <p>
                                By accessing or using the Affinity International
                                website, you agree to be bound by these
                                Terms & Conditions. If you do not agree with
                                any part of these terms, please discontinue
                                use of this website.
                            </p>

                        </div>


                        <div className="policy-block">

                            <h2>2. Website Use</h2>

                            <p>
                                This website is intended to provide information
                                about Affinity International, its services,
                                products, engineering sourcing services, manufacturing coordination and export capabilities.
                                You agree to use the website only for lawful
                                purposes and not to interfere with its normal
                                operation or security.
                            </p>

                        </div>


                        <div className="policy-block">

                            <h2>3. Intellectual Property</h2>

                            <p>
                                All content available on this website,
                                including text, graphics, logos, images,
                                documents, product descriptions, and website
                                design, is the property of Affinity
                                International unless otherwise stated.
                                Unauthorized copying, reproduction, or
                                distribution is prohibited.
                            </p>

                        </div>


                        <div className="policy-block">

                            <h2>4. Product Information</h2>

                            <p>
                                Product descriptions, specifications,
                                photographs, and technical information are
                                provided for general reference only.
                                The products, images and technical information presented on this website are intended to illustrate the types of engineering sourcing and manufacturing solutions offered by Affinity International. Product specifications and final deliverables may vary depending on customer requirements and project scope.
                            </p>

                        </div>


                        <div className="policy-block">

                            <h2>5. Quotations & Orders</h2>

                            <p>
                            Submission of an enquiry through this website does not constitute acceptance of an order or create any contractual obligation. All quotations are subject to technical review, commercial agreement, manufacturing feasibility and final written confirmation by Affinity International.
                            </p>

                        </div>


                            <div className="policy-block">

                            <h2>6. Confidential Information</h2>

                            <p>
                            Customers are requested not to upload confidential information unless appropriate confidentiality arrangements have been agreed. Any technical drawings or documents voluntarily submitted through the quotation form will be handled with reasonable care and used only for evaluating the enquiry and providing engineering sourcing services.
                            </p>

                        </div>


                        <div className="policy-block">

                            <h2>7. Third-Party Links</h2>

                            <p>
                                This website may contain links to external
                                websites for user convenience. Affinity
                                International is not responsible for the
                                content, privacy practices, or availability of
                                third-party websites.
                            </p>

                        </div>


                        <div className="policy-block">

                            <h2>8. Limitation of Liability</h2>

                            <p>
                                Affinity International shall not be liable for
                                any direct, indirect, incidental, or
                                consequential damages arising from the use of
                                this website or reliance on any information
                                made available through it.
                            </p>

                        </div>


                        <div className="policy-block">

                            <h2>9. Changes to These Terms</h2>

                            <p>
                                We reserve the right to update or modify these
                                Terms & Conditions at any time without prior
                                notice. Continued use of this website after any
                                changes are published constitutes acceptance of
                                the revised terms.
                            </p>

                        </div>


                        <div className="policy-block">

                            <h2>10. Governing Law</h2>

                            <p>
                                These Terms & Conditions shall be governed by
                                and interpreted in accordance with the laws of
                                India. Any disputes arising from the use of
                                this website shall be subject to the
                                jurisdiction of the competent courts in India.
                            </p>

                        </div>


                        <div className="policy-block">

                            <h2>11. Contact Information</h2>

                            <p>
                                If you have any questions regarding these
                                Terms & Conditions, please contact Affinity
                                International through the contact information
                                provided on our Contact page.
                            </p>

                        </div>

                    </div>
</Reveal></div>

            </section>

            <Footer />

        </>
    );
}