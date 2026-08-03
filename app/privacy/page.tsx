import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import "./privacy.css";

export default function PrivacyPolicy() {

    return (

        <>

            <Navbar />

            {/* HERO */}

            <section className="privacy-hero">

                <div className="privacy-container">

                    <span className="privacy-tag">
                        LEGAL INFORMATION
                    </span>

                    <h1>
                        Privacy Policy
                    </h1>

                    <p>
                        We value your privacy and are committed to protecting
                        your personal information. This Privacy Policy explains
                        how Affinity International collects, uses and safeguards
                        information provided through our website and business
                        communications.
                    </p>

                    <span className="updated">
                        Last Updated • August 2026
                    </span>

                </div>

            </section>


            {/* CONTENT */}

            <section className="privacy-content">

                <div className="privacy-container">

                    <div className="privacy-box">

                        <h2>1. Introduction</h2>

                        <p>

                            Affinity International respects your privacy and
                            is committed to protecting the personal information
                            you share with us. This Privacy Policy explains how
                            information is collected, used and protected when
                            you visit our website or communicate with us.

                        </p>


                        <h2>2. Information We Collect</h2>

                        <ul>

                            <li>Name and company information</li>

                            <li>Email address and phone number</li>

                            <li>Business enquiry details</li>

                            <li>Country and location information</li>

                            <li>Website usage information such as IP address,
                                browser type and pages visited</li>

                        </ul>


                        <h2>3. How We Use Your Information</h2>

                        <p>

                            Information collected is used to respond to
                            enquiries, provide quotations, improve our
                            services, communicate with customers and fulfil
                            business requirements.

                        </p>


                        <h2>4. Cookies & Analytics</h2>

                        <p>

                            Our website may use cookies and analytics tools
                            to understand visitor behaviour and improve website
                            performance. You may disable cookies through your
                            browser settings if preferred.

                        </p>


                        <h2>5. Sharing of Information</h2>

                        <p>

                            We do not sell personal information. Information
                            may be shared only with trusted suppliers,
                            logistics partners, government authorities or
                            service providers where necessary for business,
                            legal or regulatory purposes.

                        </p>


                        <h2>6. Third-Party Websites</h2>

                        <p>

                            Our website may contain links to third-party
                            websites. We are not responsible for the privacy
                            practices or content of those external websites.

                        </p>


                        <h2>7. Data Security</h2>

                        <p>

                            We implement appropriate administrative,
                            technical and organisational measures to protect
                            your information from unauthorised access,
                            disclosure or misuse.

                        </p>


                        <h2>8. Your Rights</h2>

                        <p>

                            You may request access, correction or deletion of
                            your personal information, subject to applicable
                            legal and business obligations.

                        </p>


                        <h2>9. Contact Us</h2>

                        <p>

                            If you have any questions regarding this Privacy
                            Policy or how your information is handled, please
                            contact us through the details provided on our
                            Contact page.

                        </p>


                        <h2>10. Jurisdiction</h2>

                        <p>

                            This Privacy Policy shall be governed by the laws
                            of India. Any disputes arising from the use of this
                            website shall fall under the jurisdiction of the
                            competent courts in India.

                        </p>

                    </div>

                </div>

            </section>

            <Footer />

        </>

    );

}