"use client";

import { motion } from "framer-motion";

type Props = {
  on: boolean;
  onToggle: () => void;
};

export default function Lamp({
  on,
  onToggle,
}: Props) {
  return (
    <div
      className="
      absolute
      right-36
      bottom-10
      z-30

      flex
      flex-col
      items-center
      "
    >
      {/* Glow */}

      {on && (
        <motion.div
          animate={{
            opacity: [0.72, 0.9, 0.82, 0.95, 0.88],
            scale: [1, 1.02, 0.99, 1.01, 1],
          }}
          transition={{
            repeat: Infinity,
            duration: 4,
            ease: "easeInOut",
          }}
          className="
          absolute
          bottom-24

          h-44
          w-44

          rounded-full

          bg-yellow-200/40

          blur-3xl
          "
        />
      )}

      {/* Shade */}

      <motion.button
        whileHover={{
          y: -2,
        }}
        whileTap={{
          scale: 0.96,
        }}
        onClick={onToggle}
        className="
        relative
        z-20

        h-16
        w-16

        rounded-t-full

        bg-gradient-to-b
        from-[#FFF3C4]
        to-[#F8D879]

        shadow-lg
        "
      >
        {/* Bulb */}

        <motion.div
          animate={{
            scale: on ? [1, 1.08, 1] : 1,
          }}
          transition={{
            repeat: Infinity,
            duration: 2.5,
          }}
          className={`
          absolute
          bottom-1
          left-1/2

          h-5
          w-5

          -translate-x-1/2

          rounded-full

          transition-all
          duration-500

          ${
            on
              ? "bg-yellow-100 shadow-[0_0_25px_rgba(255,230,120,.95)]"
              : "bg-neutral-400"
          }
          `}
        />
      </motion.button>

      {/* Neck */}

      <div
        className="
        h-12
        w-2

        rounded-full

        bg-[#A7A7B4]
        "
      />

      {/* Base */}

      <div
        className="
        h-3
        w-14

        rounded-full

        bg-[#8E8EA0]
        "
      />
    </div>
  );
}