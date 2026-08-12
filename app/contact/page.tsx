"use client";

import "./contact.css";
import Reveal from "@/components/Reveal";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
export default function ContactPage() {

    const [loading, setLoading] = useState(false);

    const [success, setSuccess] = useState("");

    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
        full_name: "",
        company: "",
        email: "",
        phone: "",
        country: "",
        product_category: "",
        quantity: "",
        message: "",
        privacy_accepted: false,
    });
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const handleChange = (
        e: React.ChangeEvent<
            HTMLInputElement |
            HTMLTextAreaElement |
            HTMLSelectElement
        >
    ) => {

        const { name, value, type } = e.target;

        setFormData({
            ...formData,
            [name]:
                type === "checkbox"
                    ? (e.target as HTMLInputElement).checked
                    : value,
        });

    };

    const handleSubmit = async (
        e: React.FormEvent
    ) => {

        e.preventDefault();

        setLoading(true);
        setError("");
        setSuccess("");

        if (!formData.privacy_accepted) {
            setError("Please accept the Privacy Policy.");
            setLoading(false);
            return;
        }

        let fileUrl = "";

if (selectedFile) {

    const fileName =
        `${Date.now()}-${selectedFile.name}`;

    const { error: uploadError } =
        await supabase.storage
            .from("enquiry-files")
            .upload(fileName, selectedFile);

    if (uploadError) {

    
        setError(uploadError.message);

        setLoading(false);

        return;
    }

    const { data } =
        supabase.storage
            .from("enquiry-files")
            .getPublicUrl(fileName);

    fileUrl = data.publicUrl;
}




    const { data, error } = await supabase
    .from("enquiries")
    .insert([
        {
        full_name: formData.full_name,
        company: formData.company,
        email: formData.email,
        phone: formData.phone,
        country: formData.country,
        product_category: formData.product_category,
        quantity: formData.quantity,
        message: formData.message,
        privacy_accepted: formData.privacy_accepted,
        file_url: fileUrl,
        status: "New",
        },
    ])


        if (error) {
            setError("Something went wrong. Please try again.");
            return;
        }
        else {

            await fetch("/api/send-email", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    full_name: formData.full_name,
                    company: formData.company,
                    email: formData.email,
                    phone: formData.phone,
                    country: formData.country,
                    product_category: formData.product_category,
                    quantity: formData.quantity,
                    message: formData.message,
                    file_url: fileUrl,
                }),
            });

            setSuccess("Thank you! Your enquiry has been submitted successfully.");

            setFormData({
                full_name: "",
                company: "",
                email: "",
                phone: "",
                country: "",
                product_category: "",
                quantity: "",
                message: "",
                privacy_accepted: false,
            });
            setSelectedFile(null);
        }

        setLoading(false);

    };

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
                            Looking for a reliable engineering sourcing and manufacturing partner? Share your technical requirements, drawings or samples, and our engineering team will evaluate your project, identify the most suitable manufacturing partner and coordinate the complete production process.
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

                                <form onSubmit={handleSubmit}>

                                    <div className="form-grid">

                                        <Reveal delay={0.05}>
                                            <div className="form-group">
                                                <label>Company Name</label>
                                                <input
                                                type="text"
                                                name="company"
                                                placeholder="Your Company"
                                                value={formData.company}
                                                onChange={handleChange}
                                                required
                                                />
                                            </div>
                                        </Reveal>

                                        <Reveal delay={0.1}>
                                            <div className="form-group">
                                                <label>Contact Person</label>
                                                <input
                                                type="text"
                                                name="full_name"
                                                placeholder="Full Name"
                                                value={formData.full_name}
                                                onChange={handleChange}
                                                required
                                                />
                                            </div>
                                        </Reveal>

                                        <Reveal delay={0.15}>
                                            <div className="form-group">
                                                <label>Email Address</label>
                                                <input
                                                type="email"
                                                name="email"
                                                placeholder="example@email.com"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                                / >
                                            </div>
                                        </Reveal>

                                        <Reveal delay={0.2}>
                                            <div className="form-group">
                                                <label>Phone Number</label>
                                                <input
                                                type="tel"
                                                name="phone"
                                                placeholder="+91 XXXXX XXXXX"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                />
                                            </div>
                                        </Reveal>

                                        <Reveal delay={0.25}>
                                            <div className="form-group">
                                                <label>Country</label>
                                                <input
                                                type="text"
                                                name="country"
                                                placeholder="Country"
                                                value={formData.country}
                                                onChange={handleChange}
                                                required
                                                />
                                            </div>
                                        </Reveal>

                                        <Reveal delay={0.3}>
                                            <div className="form-group">
                                                <label>Product Category</label>

                                            <select
                                                name="product_category"
                                                value={formData.product_category}
                                                onChange={handleChange}
                                                required
                                                >
                                                <option value="" disabled>
                                                    Select Category
                                                </option>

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
                                            name="quantity"
                                            placeholder="Example : 1000 Pieces"
                                            value={formData.quantity}
                                            onChange={handleChange}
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
                                            name="message"
                                            placeholder="Describe your product requirements..."
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                            />

                                        </div>

                                    </Reveal>

                                    <Reveal delay={0.45}>

                                        <div className="form-group">

                                            <label>
                                                Upload Drawings / CAD Files / Samples (Optional)
                                            </label>

                                            <input
                                                type="file"
                                                accept=".pdf,.dwg,.dxf,.step,.stp,.zip,.jpg,.jpeg,.png"
                                                onChange={(e) => {
                                                    if (e.target.files && e.target.files.length > 0) {
                                                        setSelectedFile(e.target.files[0]);
                                                    }
                                                }}
                                            />

                                        </div>

                                    </Reveal>
                                    <Reveal delay={0.5}>

                                    <div className="privacy-check">

                                        <label>

                                            <input
                                            type="checkbox"
                                            name="privacy_accepted"
                                            checked={formData.privacy_accepted}
                                            onChange={handleChange}
                                            required
                                            />

                                            <span>
                                                I agree to the{" "}
                                                <a href="/privacy">
                                                    Privacy Policy
                                                </a>{" "}
                                                and consent to Affinity International storing my enquiry and uploaded files solely for responding to my request.
                                            </span>

                                        </label>

                                    </div>

                                </Reveal>

                                <Reveal delay={0.55}>

                                    <button
                                        type="submit"
                                        className="btn btn-green"
                                        disabled={loading}
                                    >
                                        {loading ? "Submitting..." : "Request a Quote"}
                                    </button>
                                    {success && (
                                    <p className="success-message">
                                        {success}
                                    </p>
                                    )}

                                    {error && (
                                    <p className="error-message">
                                        {error}
                                    </p>
                                    )}

                                </Reveal>

                                <Reveal delay={0.6}>

                                    <p className="response-time">

                                        Initial response within
                                        <strong> 24–48 business hours.</strong>

                                    </p>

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
                                    Speak With Our Engineering Team
                                </h2>

                                <p className="section-description">
                                    Reach out directly through phone, email or
                                    visit our office. We're ready to discuss your engineering, sourcing and manufacturing requirements and recommend the most suitable manufacturing solution.
                                </p>

                                <Reveal delay={0.3}>
                                    <a
                                        href="tel:+918590640870"
                                        className="info-item info-item-link"
                                    >
                                        <h4>Office Phone</h4>
                                        <span>+91 85906 40870</span>
                                    </a>
                                </Reveal>

                                <Reveal delay={0.38}>
                                    <a
                                        href="https://mail.google.com/mail/?view=cm&fs=1&to=info@affinityinternational.in"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="info-item info-item-link"
                                    >
                                        <h4>Email</h4>
                                        <span>info@affinityinternational.in</span>
                                    </a>
                                </Reveal>

                                <Reveal delay={0.46}>
                                    <a
                                        href="https://www.google.com/maps/search/?api=1&query=Thuravoor%2C%20Angamaly%2C%20Ernakulam%20District%2C%20Kerala%2C%20India"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="info-item info-item-link"
                                    >
                                        <h4>Office Address</h4>
                                        <span>
                                            Thuravoor,
                                            Angamaly,
                                            Ernakulam District,
                                            Kerala,
                                            India
                                        </span>
                                    </a>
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