"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

type RevealProps = {
    children: ReactNode;
    direction?: "up" | "left" | "right" | "scale";
    delay?: number;
};

export default function Reveal({
    children,
    direction = "up",
    delay = 0,
}: RevealProps) {

    const variants = {
        up: { opacity: 0, y: 60 },
        left: { opacity: 0, x: -60 },
        right: { opacity: 0, x: 60 },
        scale: { opacity: 0, scale: 0.9 },
    };

    return (
        <motion.div
            style={{ overflow: "hidden" }}
            initial={variants[direction]}
            whileInView={{
                opacity: 1,
                x: 0,
                y: 0,
                scale: 1,
            }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
                duration: 1.1,
                delay,
                ease: [0.25, 1, 0.5, 1],
            }}
        >
            {children}
        </motion.div>
    );
}