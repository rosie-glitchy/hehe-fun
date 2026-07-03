"use client";

import { motion } from "framer-motion";

type Props = {
  pulse: number;
  x: number;
  y: number;
};

export default function WaterSurface({
  pulse,
  x,
  y,
}: Props) {
  return (
    <>
      {/* Base water */}

      <div
        className="
          absolute
          inset-0

          bg-[linear-gradient(180deg,#fcfeff_0%,#edf6ff_30%,#dbeeff_65%,#d2e8ff_100%)]
        "
      />

      {/* Reflection 1 */}

      <motion.div
        animate={{
          x: [-80, 80, -80],
          y: [-40, 20, -40],
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute

          -left-60
          -top-60

          h-[700px]
          w-[700px]

          rounded-full

          bg-white/35

          blur-[140px]
        "
      />

      {/* Reflection 2 */}

      <motion.div
        animate={{
          x: [60, -40, 60],
          y: [40, -30, 40],
          scale: [1.1, 1, 1.1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute

          right-[-250px]
          top-[15%]

          h-[650px]
          w-[650px]

          rounded-full

          bg-sky-100/30

          blur-[130px]
        "
      />

      {/* Reflection 3 */}

      <motion.div
        animate={{
          x: [-40, 30, -40],
          y: [20, -30, 20],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute

          left-1/3
          bottom-[-250px]

          h-[550px]
          w-[550px]

          rounded-full

          bg-cyan-100/30

          blur-[120px]
        "
      />

      {/* Animated light */}

      <motion.div
        animate={{
          opacity: [0.05, 0.16, 0.05],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
        }}
        className="
          absolute

          inset-0

          bg-[radial-gradient(circle_at_50%_35%,rgba(255,255,255,.9),transparent_55%)]

          blur-3xl
        "
      />

      {/* Click reflection */}

      <motion.div
        key={pulse}
        initial={{
          scale: 0,
          opacity: 0.55,
        }}
        animate={{
          scale: 8,
          opacity: 0,
        }}
        transition={{
          duration: 1.2,
          ease: "easeOut",
        }}
        className="
          pointer-events-none

          absolute

          h-32
          w-32

          rounded-full

          bg-white/40

          blur-3xl
        "
        style={{
          left: x - 64,
          top: y - 64,
        }}
      />

    <motion.div
    animate={{
        x: ["-30%", "120%"],
    }}
    transition={{
        duration: 10,
        repeat: Infinity,
        ease: "linear",
    }}
    className="
        absolute

        top-0
        bottom-0

        w-72

        rotate-12

        bg-white/10

        blur-3xl
    "
    />
      {/* Very subtle blue overlay */}

      <div
        className="
          absolute

          inset-0

          bg-gradient-to-b

          from-transparent

          via-sky-100/10

          to-sky-200/20
        "
      />
    </>
  );
}