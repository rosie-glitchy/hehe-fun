"use client";

import { motion } from "framer-motion";

type Props = {
  x: number;
  y: number;
};

const rings = [
  {
    size: 56,
    scale: 3.5,
    opacity: 0.45,
    border: "2px",
    delay: 0,
  },
  {
    size: 64,
    scale: 5,
    opacity: 0.28,
    border: "1.5px",
    delay: 0.12,
  },
  {
    size: 72,
    scale: 6.6,
    opacity: 0.15,
    border: "1px",
    delay: 0.24,
  },
];

export default function Ripple({
  x,
  y,
}: Props) {
  return (
    <div
      className="pointer-events-none absolute"
      style={{
        left: x,
        top: y,
      }}
    >
      {/* soft center glow */}

      <motion.div
        initial={{
          scale: 0,
          opacity: 0.45,
        }}
        animate={{
          scale: 2,
          opacity: 0,
        }}
        transition={{
          duration: 0.7,
        }}
        className="
          absolute

          h-6
          w-6

          -translate-x-1/2
          -translate-y-1/2

          rounded-full

          bg-white

          blur-md
        "
      />

      {rings.map((ring, index) => (
        <motion.div
          key={index}
          initial={{
            scale: 0,
            opacity: ring.opacity,
          }}
          animate={{
            scale: ring.scale,
            opacity: 0,
          }}
          transition={{
            duration: 1.6,
            ease: "easeOut",
            delay: ring.delay,
          }}
          className="
            absolute

            -translate-x-1/2
            -translate-y-1/2

            rounded-full

            border-violet-300
          "
          style={{
            width: ring.size,
            height: ring.size,
            borderWidth: ring.border,
          }}
        />
      ))}
    </div>
  );
}