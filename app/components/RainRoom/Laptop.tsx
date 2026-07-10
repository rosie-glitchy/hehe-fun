"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";

const keys = [
  "/sounds/typing1.mp3",
  "/sounds/typing2.mp3",
  "/sounds/typing3.mp3",
  "/sounds/typing4.mp3",
];

const messages = [
  "Building tiny experiments...",
  "Listening to the rain...",
  "Making cozy things...",
  "Compiling comfort...",
  "Everything is okay.",
  "One tiny update at a time...",
  "Brewing new ideas...",
  "The lab is feeling cozy.",
];

type Props = {
  lampOn: boolean;
};

export default function Laptop({
  lampOn,
}: Props) {

  const [awake, setAwake] = useState(true);

  const message = useMemo(() => {
    return messages[Math.floor(Math.random() * messages.length)];
  }, []);

  function playKey() {
    const random = keys[Math.floor(Math.random() * keys.length)];

    const audio = new Audio(random);

    audio.volume = 0.18;

    audio.play();
  }

  return (
    <motion.div
      whileHover={{
        y: -4,
      }}
      animate={{
        filter: lampOn
          ? "brightness(1)"
          : "brightness(1.08)",
      }}
      transition={{
        duration: .5,
      }}
      className="
      absolute
      bottom-10
      left-1/2
      -translate-x-1/2
      z-30
      "
    >
      {/* Screen */}

      <motion.div
        whileTap={{
          scale: 0.98,
        }}
        onClick={(e) => {
          e.stopPropagation();

          playKey();

          setAwake(!awake);
        }}
        className="
        relative
        h-48
        w-72
        overflow-hidden
        rounded-t-2xl
        border-[10px]
        border-neutral-900
        bg-[#101215]
        shadow-2xl
        "
      >
        {/* Screen Background */}

        <motion.div
          animate={
            awake
              ? {
                  opacity: [1, 0.96, 1],
                  filter: [
                    lampOn
                      ? "brightness(1)"
                      : "brightness(1.25)",

                    lampOn
                      ? "brightness(1.05)"
                      : "brightness(1.35)",

                    lampOn
                      ? "brightness(1)"
                      : "brightness(1.25)",
                  ],
                }
              : {}
          }
          transition={{
            repeat: Infinity,
            duration: 5,
            ease: "easeInOut",
          }}
          className={`
          absolute
          inset-0
          transition-all
          duration-500

          ${
            awake
              ? "bg-gradient-to-b from-[#20183E] via-[#181D32] to-[#0D0E17]"
              : "bg-black"
          }
          `}
        />

          {awake && (
            <motion.div
              animate={{
                opacity: lampOn ? 0.12 : 0.32,
              }}
              transition={{
                duration: 0.5,
              }}
              className="
              absolute
              inset-0

              rounded-lg

              bg-violet-400

              blur-3xl

              pointer-events-none
              "
            />
          )}

        {awake && (
          <>
            {/* Logo */}

            <div
              className="
              absolute
              left-6
              top-6
              text-3xl
              font-black
              text-violet-300
              "
            >
              hehe.
            </div>

            {/* Cursor */}

            <motion.div
              animate={{
                opacity: [1, 0, 1],
              }}
              transition={{
                repeat: Infinity,
                duration: 0.8,
              }}
              className="
              absolute
              left-28
              top-8
              h-8
              w-[3px]
              bg-violet-300
              "
            />

            {/* Tiny Mouse Cursor */}

            <motion.div
              animate={{
                x: [0, 3, -2, 2, 0],
                y: [0, -2, 1, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 12,
                ease: "easeInOut",
              }}
              className="
              absolute
              bottom-12
              right-10
              h-2
              w-2
              rounded-full
              bg-violet-300/50
              "
            />

            {/* Message */}

            <p
              className="
              absolute
              left-6
              bottom-6
              text-xs
              text-neutral-400
              "
            >
              {message}
            </p>
          </>
        )}
      </motion.div>

      {/* Base */}

      <div
        className="
        relative
        h-4
        w-[340px]
        -translate-x-[18px]
        rounded-b-full
        bg-gradient-to-b
        from-neutral-300
        via-neutral-400
        to-neutral-500
        "
      >
        {/* Trackpad */}

        <div
          className="
          absolute
          left-1/2
          top-1
          h-2
          w-20
          -translate-x-1/2
          rounded-full
          bg-neutral-500
          "
        />
      </div>
    </motion.div>
  );
}