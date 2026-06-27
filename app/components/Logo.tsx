"use client";

import { motion } from "framer-motion";

type LogoProps = {
  animate?: boolean;
};

export default function Logo({ animate = true }: LogoProps) {
  return (
    <motion.h1
      initial={animate ? { opacity: 0, scale: 0.96 } : false}
      animate={animate ? { opacity: 1, scale: 1 } : {}}
      transition={{
        duration: 0.8,
        ease: "easeOut",
      }}
      className="select-none text-7xl font-black tracking-[-0.04em] md:text-9xl"
      style={{
        fontFamily: "var(--font-space)",
      }}
    >
      hehe
      <motion.span
        initial={animate ? { scale: 0 } : false}
        animate={animate ? { scale: 1 } : {}}
        transition={{
          type: "spring",
          stiffness: 350,
          damping: 14,
        }}
        className="text-violet-500"
      >
        .
      </motion.span>
    </motion.h1>
  );
}