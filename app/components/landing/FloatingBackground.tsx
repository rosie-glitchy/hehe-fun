"use client";

import { motion,
  useScroll,
  useTransform,
 } from "framer-motion";
import FloatingItem from "./FloatingItem";
import { useEffect, useState } from "react";

const items = [
  {
    emoji: "🫧",
    size: "text-6xl",
    top: "8%",
    left: "6%",
    duration: 18,
    depth: 1,
    opacity: 0.55,
    blur: "",
    delay: 0.4,
  },
  {
    emoji: "🎈",
    size: "text-7xl",
    top: "15%",
    right: "8%",
    duration: 26,
    depth: 0.5,
    opacity: 0.35,
    blur: "blur-[1px]",
    delay: 2.1,
  },
  {
    emoji: "🌧️",
    size: "text-5xl",
    bottom: "16%",
    left: "10%",
    duration: 22,
    depth: 1.8,
    opacity: 0.28,
    blur: "blur-sm",
    delay: 0.4,
  },
  {
    emoji: "🫧",
    size: "text-5xl",
    bottom: "12%",
    right: "18%",
    duration: 20,
    depth: 1.2,
    opacity: 0.45,
    blur: "",
    delay: 0.4,
  },
  {
    emoji: "🎈",
    size: "text-6xl",
    top: "48%",
    left: "82%",
    duration: 28,
    depth: 0.8,
    opacity: 0.3,
    blur: "blur-sm",
    delay: 4,
  },
  {
    emoji: "🫧",
    size: "text-4xl",
    top: "60%",
    left: "18%",
    duration: 24,
    depth: 1.4,
    opacity: 0.5,
    blur: "",
    delay: 2.1,
  },
  {
    emoji: "🌧️",
    size: "text-4xl",
    bottom: "38%",
    right: "40%",
    duration: 30,
    depth: 2,
    opacity: 0.2,
    blur: "blur-sm",
    delay: 4,
  },
];

export default function FloatingBackground() {

    const { scrollY } = useScroll();

    const y = useTransform(
        scrollY,
        [0, 1000],
        [0, -40]
    );

    return (

        <motion.div

            style={{ y }}

            className="pointer-events-none fixed inset-0 overflow-hidden"

        >

            {items.map((item,index)=>(

                <FloatingItem

                    key={index}

                    {...item}

                />

            ))}

            <div
                className="
                absolute
                inset-0
                bg-gradient-to-b
                from-white/10
                via-transparent
                to-violet-50/20
                "
            />

            <div
                className="
                absolute
                inset-0
                bg-[radial-gradient(circle_at_center,transparent_45%,rgba(255,255,255,.35))]
                "
            />

        </motion.div>

    );

}