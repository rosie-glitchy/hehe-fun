"use client";

import { useEffect, useState } from "react";
import Logo from "./Logo";
import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { greetings } from "@/data/greetings";

export default function Hero() {

  const [greeting, setGreeting] = useState("");

  useEffect(() => {

    const random =
      greetings[Math.floor(Math.random() * greetings.length)];

    setGreeting(random);

  }, []);

  const { scrollY } = useScroll();

  // whole hero
  const heroOpacity = useTransform(scrollY, [0, 550], [1, 0]);
  const heroScale = useTransform(scrollY, [0, 550], [1, 0.96]);

  // badge
  const badgeOpacity = useTransform(scrollY, [0, 120], [1, 0]);
  const badgeY = useTransform(scrollY, [0, 120], [0, -40]);

  // greeting
  const greetingOpacity = useTransform(scrollY, [80, 220], [1, 0]);
  const greetingY = useTransform(scrollY, [80, 220], [0, -30]);

  // subtitle
  const subtitleOpacity = useTransform(scrollY, [180, 320], [1, 0]);
  const subtitleY = useTransform(scrollY, [180, 320], [0, -20]);

  // logo
  const logoOpacity = useTransform(scrollY, [250, 480], [1, 0]);
  const logoScale = useTransform(scrollY, [250, 480], [1, 0.92]);

  return (

    <motion.section

      style={{
        opacity: heroOpacity,
        scale: heroScale,
      }}

      className="
      sticky
      top-0
      flex
      min-h-screen
      flex-col
      items-center
      justify-center
      px-6
      "

    >

      {/* Lab */}

      <motion.div

        style={{
          opacity: badgeOpacity,
          y: badgeY,
        }}

        initial={{
          opacity:0,
          y:-20,
        }}

        animate={{
          opacity:1,
          y:0,
        }}

        transition={{
          delay:.3,
        }}

        className="
        mb-4
        rounded-full
        border
        border-violet-200
        bg-white/70
        px-3
        py-1.5
        backdrop-blur
        "

      >

        <span
          style={{
            fontFamily:"var(--font-mono)",
            fontSize:"12px",
            letterSpacing:".15em",
          }}
        >

          🧪 LAB 001.0.0.1

        </span>

      </motion.div>

      {/* Greeting */}

      <motion.p

        style={{
          opacity:greetingOpacity,
          y:greetingY,
          fontFamily:"var(--font-mono)",
        }}

        initial={{
          opacity:0,
        }}

        animate={{
          opacity:1,
        }}

        transition={{
          delay:.45,
        }}

        className="
        mb-6
        text-lg
        text-neutral-600
        "

      >

        {greeting}

      </motion.p>

      {/* Logo */}

      <motion.div

        style={{
          opacity:logoOpacity,
          scale:logoScale,
        }}

      >

        <Logo />

      </motion.div>

      {/* Subtitle */}

      <motion.p

        style={{
          opacity:subtitleOpacity,
          y:subtitleY,
        }}

        initial={{
          opacity:0,
        }}

        animate={{
          opacity:1,
        }}

        transition={{
          delay:.65,
        }}

        className="
        mt-6
        max-w-md
        text-center
        text-lg
        text-neutral-500
        "

      >

        Tiny experiments for bored humans.

      </motion.p>

    </motion.section>

  );

}