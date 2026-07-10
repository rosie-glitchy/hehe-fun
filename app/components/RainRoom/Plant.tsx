"use client";

import { motion } from "framer-motion";

export default function Plant() {
  return (
    <motion.div
      whileHover={{
        y: -4,
        rotate: -2,
      }}
      className="
      absolute
      right-72
      bottom-10
      z-30
      flex
      flex-col
      items-center
      "
    >
      {/* Leaves */}

      <motion.div
        animate={{
          rotate: [-2, 2, -2],
        }}
        transition={{
          repeat: Infinity,
          duration: 4,
          ease: "easeInOut",
        }}
        className="relative h-20 w-20"
      >
        {/* Left */}

        <div
          className="
          absolute
          left-3
          top-5

          h-12
          w-6

          rounded-full

          bg-gradient-to-b
          from-green-300
          to-green-500

          rotate-[-35deg]
          "
        />

        {/* Right */}

        <div
          className="
          absolute
          right-3
          top-5

          h-12
          w-6

          rounded-full

          bg-gradient-to-b
          from-green-300
          to-green-500

          rotate-[35deg]
          "
        />

        {/* Center */}

        <div
          className="
          absolute
          left-1/2
          top-0

          h-16
          w-7

          -translate-x-1/2

          rounded-full

          bg-gradient-to-b
          from-green-200
          to-green-500
          "
        />
      </motion.div>

      {/* Stem */}

      <div
        className="
        h-8
        w-[3px]

        bg-green-700
        "
      />

      {/* Pot */}

      <div
        className="
        relative

        h-12
        w-16

        rounded-b-2xl
        rounded-t-md

        bg-gradient-to-b
        from-[#C49A6C]
        to-[#9A6A46]

        shadow-lg
        "
      >
        {/* Soil */}

        <div
          className="
          absolute

          left-1
          right-1
          top-1

          h-3

          rounded-full

          bg-[#5E4632]
          "
        />
      </div>
    </motion.div>
  );
}