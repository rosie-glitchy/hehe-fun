"use client";

import { motion } from "framer-motion";

type Props = {
  x: number;
  y: number;
};

export default function SplashParticle({
  x,
  y,
}: Props) {
  return (
    <>
      {Array.from({ length: 10 }).map((_, i) => {

        const angle =
          Math.random() * Math.PI * 2;

        const distance =
          12 + Math.random() * 30;

        return (
          <motion.div
            key={i}
            initial={{
              x: 0,
              y: 0,
              opacity: 0.7,
              scale: 1,
            }}
            animate={{
              x: Math.cos(angle) * distance,
              y: Math.sin(angle) * distance,
              opacity: 0,
              scale: 0,
            }}
            transition={{
              duration: 0.65,
              ease: "easeOut",
            }}
            className="
              absolute

              h-1.5
              w-1.5

              rounded-full

              bg-white
            "
            style={{
              left: x,
              top: y,
            }}
          />
        );
      })}
    </>
  );
}