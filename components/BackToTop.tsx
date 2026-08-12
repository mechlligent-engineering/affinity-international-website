"use client";

import { useEffect, useState } from "react";
import { FiChevronUp } from "react-icons/fi";
import "./BackToTop.css";

export default function BackToTop() {
    const [show, setShow] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setShow(window.scrollY > 500);
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return (
        <button
            type="button"
            className={`back-to-top ${show ? "show" : ""}`}
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Back to top"
        >
            <FiChevronUp />
        </button>
    );
}