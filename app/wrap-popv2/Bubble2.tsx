"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";

type Props = {
  onPop: () => void;
  isDragging?: boolean;
};

const popSounds = [
    "/sounds/pop1.wav",
    "/sounds/pop2.mp3",
    "/sounds/pop3.mp3",
    "/sounds/pop4.mp3",
];

const inflateSounds = [
    "/sounds/inflate1.mp3",
    "/sounds/inflate2.mp3",
];

export default function Bubble2({
    onPop,
    isDragging,
  }: Props) {

  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const [popped, setPopped] = useState(false);

  function handlePop() {
    if (popped) return;

    setPopped(true);

      const respawnTime =
        1000 + Math.random() * 500;

      timeoutRef.current = setTimeout(() => {
        setPopped(false);

          const randomInflate =
            inflateSounds[
                Math.floor(Math.random()*inflateSounds.length)
            ];

        const inflate = new Audio(randomInflate);

        inflate.volume = 0.18;

        inflate.play();

    }, respawnTime);

    onPop();

    // SOUND HERE

    const random =
      popSounds[Math.floor(Math.random() * popSounds.length)];

  const audio = new Audio(random);

    audio.volume = 0.35;

    audio.play().catch(console.error);

  }
  
    useEffect(() => {

    return () => {

        if (timeoutRef.current) {

            clearTimeout(timeoutRef.current);

        }

    };

}, []);

  return (
    <motion.button
      onClick={handlePop}

      onPointerEnter={() => {
        if (isDragging) {
          handlePop();
        }
      }}

      whileHover={!popped ? { scale: 1.05 } : {}}
      whileTap={!popped ? { scaleX: 0.96,
        scaleY: 0.74, } : {}}
      animate={{
        scale: popped ? 0.82 : [0.82, 0.9, 0.97, 1],

        boxShadow: popped
          ? "inset 0 4px 8px rgba(0,0,0,0.10)"
          : "0 10px 20px rgba(167,139,250,0.18)",
      }}
      transition={{
          duration: 0.6,
          ease: "easeOut",
      }}
      className={`
        relative
        h-12
        w-12
        rounded-full
        overflow-hidden
        ${
          popped
            ? "bg-violet-100 shadow-inner"
            : "bg-gradient-to-br from-white via-violet-50 to-violet-100"
        }
      `}
    >
      {!popped && (
        <>
          {/* highlight */}
          <div className="absolute left-2 top-2 h-3 w-3 rounded-full bg-white/80" />

          {/* inner circle */}
          <div className="absolute inset-2 rounded-full border border-white/50" />
        </>
      )}

      <AnimatePresence>
        {popped && (
          <motion.div
            initial={{
              opacity: 1,
              scale: 0,
            }}
            animate={{
              opacity: 1,
              scale: 1.4,
            }}
            exit={{
              opacity: 0,
            }}
            transition={{
              duration: 0.2,
            }}
            className="absolute inset-0 flex items-center justify-center"
          >
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  );
}