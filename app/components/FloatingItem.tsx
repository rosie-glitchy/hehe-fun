"use client";

import { motion } from "framer-motion";
import useParallax from "../hooks/useParallax";

type Props = {
  emoji: string;
  size: string;
  duration: number;
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
  depth: number;
};

export default function FloatingItem({
  emoji,
  size,
  duration,
  top,
  left,
  right,
  bottom,
  depth,
}: Props) {

  const { x, y } = useParallax(depth);

  return (
    <motion.div
      animate={{
        y: [-15, 15, -15],
        rotate: [-2, 2, -2],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className={`absolute ${size} opacity-30 select-none`}
      style={{
        top,
        left,
        right,
        bottom,

        x,
        y,
      }}
    >
      {emoji}
    </motion.div>
  );
}