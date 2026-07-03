"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Logo from "./Logo";
import { playSound } from "@/utils/playSound";

type IntroProps = {
  onFinish: () => void;
};

const WORD = "hehe";

const typingSounds = [
  "/sounds/typing1.mp3",
  "/sounds/typing2.mp3",
  "/sounds/typing3.mp3",
  "/sounds/typing4.mp3",
];

export default function Intro({ onFinish }: IntroProps) {
  const [text, setText] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const [showDot, setShowDot] = useState(false);
  const [showLogo, setShowLogo] = useState(false);
  const [started, setStarted] = useState(false);
  const [skipIntro, setSkipIntro] = useState(false);
  const [flash,setFlash]=useState(false);

  useEffect(() => {
    if (skipIntro) {
      onFinish();
    }
  }, [skipIntro, onFinish]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setSkipIntro(window.location.hash === "#experiments");
    }
  }, []);

  useEffect(() => {

    if (!started) return;

    let index = 0;

    const typing = setInterval(() => {
      index++;

      setText(WORD.slice(0, index));

      if (index <= typingSounds.length) {
        playSound(typingSounds[index - 1], 0.25);
      }

      if (index === WORD.length) {
        clearInterval(typing);

        setTimeout(() => {
          setShowCursor(false);
        }, 700);

        setTimeout(() => {
          playSound("/sounds/waterdrop.mp3", 0.25);
          setShowDot(true);
        }, 1000);

        setTimeout(() => {
          playSound("/sounds/giggle.mp3", 0.18);
          setShowLogo(true);
        }, 1800);

        setTimeout(() => {
          onFinish();
        }, 3500);
      }
    }, 300);

    return () => clearInterval(typing);
  }, [started,onFinish]);

if (!started && !skipIntro) {

    return (

        <motion.div

            initial={{ opacity: 0 }}

            animate={{ opacity: 1 }}

            className="
            fixed
            inset-0
            z-50
            flex
            cursor-pointer
            flex-col
            items-center
            justify-center
            bg-[#FCFBFF]
            "

            onClick={() => {

              setFlash(true);

              setShowCursor(false);

              playSound("/sounds/bloop.mp3",0.25);

              setTimeout(() => {

                  setShowCursor(true);

                  setStarted(true);

              },180);

          }}

        >

            <motion.div

                animate={{
                  y:[0,-8,0],
                  rotate:[0,6,-6,0],
                  scale:[1,1.04,1]
              }}

                transition={{
                    repeat:Infinity,
                    duration:2.5
                }}

                className="text-6xl"

            >

                🫧

            </motion.div>

            <h1

                className="mt-8 text-5xl font-black"

                style={{
                    fontFamily:"var(--font-space)"
                }}

            >

                Wake the Lab.

            </h1>

            <motion.p

                animate={{
                    opacity:[1,.35,1]
                }}

                transition={{
                    repeat:Infinity,
                    duration:1.8
                }}

                className="mt-5 text-neutral-500"

            >

                Click anywhere to begin

            </motion.p>

        </motion.div>

    );

}

  return (
    <div className={`

      fixed
      inset-0
      z-50
      flex
      items-center
      justify-center
      transition-colors
      duration-200

      ${flash
      ? "bg-white"
      : "bg-[#FCFBFF]"
      }

      `}>

      <AnimatePresence mode="wait">

        {!showLogo ? (

          <motion.div
            key="typing"
            className="flex items-center text-7xl font-black"
            style={{
              fontFamily: "var(--font-space)",
            }}
          >
            <span>{text}</span>

            {showDot && (
              <motion.span
                initial={{
                  scale: 0,
                }}
                animate={{
                  scale: 1,
                }}
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 12,
                }}
                className="ml-1 text-violet-500"
              >
                .
              </motion.span>
            )}

            {showCursor && (
              <motion.span
                animate={{
                  opacity: [1, 0, 1],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 0.8,
                }}
                className="ml-1"
              >
                ▋
              </motion.span>
            )}
          </motion.div>

        ) : (

          <Logo />

        )}

      </AnimatePresence>

    </div>
  );
}