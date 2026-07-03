"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import SplashParticle from "./SplashParticle";
import WaterSurface from "./WaterSurface";
import {
  motion,
  AnimatePresence,
} from "framer-motion";
import Ripple from "./Ripple";
import { addRipple } from "@/lib/globalCounter";

type RippleData = {
  id: number;
  x: number;
  y: number;
};

export default function RippleCanvas() {


  const [pulse, setPulse] = useState(0);

  const [touchPoint, setTouchPoint] = useState({
    x: 0,
    y: 0,
  });
  const rippleSounds = [
    "/sounds/ripple1.mp3",
    "/sounds/ripple2.mp3",
    "/sounds/ripple3.mp3",
    "/sounds/ripple4.mp3",
    ];

  const router = useRouter();

  const [floatingPlusOne, setFloatingPlusOne] =
  useState(0);

  const [count, setCount] = useState(0);
  const [ripples, setRipples] = useState<RippleData[]>([]);
  const [splashes, setSplashes] = useState<RippleData[]>([]);

  function createRipple(
    e: React.MouseEvent<HTMLDivElement>
  ) {
    const rect = e.currentTarget.getBoundingClientRect();

    const ripple = {
      id: Date.now() + Math.random(),
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };

      addRipple(1);

    <AnimatePresence>

        {floatingPlusOne > 0 && (

        <motion.div

        key={floatingPlusOne}

        initial={{
        opacity:1,
        y:0
        }}

        animate={{
        opacity:0,
        y:-35
        }}

        transition={{
        duration:.7
        }}

        className="
        fixed

        right-28

        top-36

        z-50

        text-2xl

        font-black

        text-violet-500
        "
        >

        +1

        </motion.div>

        )}

        </AnimatePresence>

        setPulse(Date.now());

            setTouchPoint({
            x: ripple.x,
            y: ripple.y,
            });

    setRipples((prev) => [...prev, ripple]);
    setSplashes((prev) => [...prev, ripple]);

    setCount((c) => c + 1);

    const random =
        rippleSounds[
            Math.floor(
            Math.random() * rippleSounds.length
            )
        ];

        const audio = new Audio(random);

        audio.volume = 0.08;

            audio.playbackRate =
            0.95 + Math.random() * 0.12;

        audio.play();

    setTimeout(() => {
      setRipples((prev) =>
        prev.filter((r) => r.id !== ripple.id)
      );
    }, 1200);
        setSplashes((prev) =>
        prev.filter((r) => r.id !== ripple.id)
        );

        setFloatingPlusOne(Date.now());
  }

  return (
    <main
      onClick={createRipple}
      className="
        relative
        h-screen
        w-screen
        overflow-hidden

        cursor-pointer
      "
    >
      {/* EXIT */}

      <motion.div
        whileHover={{
          y: -2,
          scale: 1.03,
        }}
        whileTap={{
          scale: .97,
        }}
        className="fixed top-6 left-6 z-50"
      >
        <Link
          href="/ripple"
          className="
            flex
            items-center
            gap-2

            rounded-full

            border
            border-white/60

            bg-white/50

            px-6
            py-3

            backdrop-blur-3xl

            shadow-[0_10px_35px_rgba(0,0,0,.08)]
          "
        >
          ← Exit Experiment
        </Link>
      </motion.div>

      {/* COUNTER */}

      <motion.div
        layout
        className="
          fixed
          top-6
          right-6
          z-50

          flex
          flex-col
          items-center

          rounded-[34px]

          border
          border-white/60

          bg-white/50

          px-7
          py-4

          backdrop-blur-3xl

          shadow-[0_10px_35px_rgba(0,0,0,.08)]
        "
      >
        <p
          className="text-[10px] tracking-[0.35em] uppercase text-violet-500"
          style={{
            fontFamily: "var(--font-mono)",
          }}
        >
          RIPPLES
        </p>

        <motion.h2
          key={count}
          initial={{
            scale: 1.2,
          }}
          animate={{
            scale: 1,
          }}
          transition={{
            type: "spring",
            stiffness: 400,
            damping: 18,
          }}
          className="text-4xl font-black"
        >
          {count.toLocaleString()}
        </motion.h2>

        <p className="mt-1 text-xs text-neutral-500">
          Keep touching the water.
        </p>
      </motion.div>

      {/* RIPPLES */}

          <WaterSurface
            pulse={pulse}
            x={touchPoint.x}
            y={touchPoint.y}
            />

      {splashes.map((splash) => (
        <SplashParticle
            key={splash.id}
            x={splash.x}
            y={splash.y}
        />
        ))}

      {ripples.map((ripple) => (
        <Ripple
          key={ripple.id}
          x={ripple.x}
          y={ripple.y}
        />
      ))}
    </main>
  );
}