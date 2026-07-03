"use client";

import { motion } from "framer-motion";

export default function ScrollIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{
        opacity: [0.5, 1, 0.5],
        y: [0, 8, 0],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="
        absolute
        bottom-10
        left-1/2
        -translate-x-1/2
        flex
        flex-col
        items-center
        gap-2
        text-violet-400
        "
    >
      <motion.div
        animate={{
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="text-3xl"
      >
        🫧
      </motion.div>

      <p
        className="text-xs uppercase tracking-[0.3em]"
        style={{
          fontFamily: "var(--font-mono)",
        }}
      >
        Explore
      </p>

      <motion.div
        animate={{
          y: [0, 6, 0],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
        }}
        className="text-lg"
      >
        ↓
      </motion.div>
    </motion.div>
  );
}