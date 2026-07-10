"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import BubbleGrid from "./BubbleGrid2";
import useUISound from "@/hooks/useUISound";
import { getWrapPopV2Count } from "@/lib/globalCounter";
import { useRouter } from "next/navigation";

export default function WrapPopPage2() {

  const router = useRouter();

  const ui = useUISound();

    useEffect(()=>{

      async function load(){

          const count=

          await getWrapPopV2Count();

          setGlobalCount(count);

      }

      load();

  },[]);

    const [globalCount, setGlobalCount] = useState(10000);

      useEffect(() => {

          async function load() {

              const count = await getWrapPopV2Count();

              setGlobalCount(count);

          }

          load();

      }, []);

  useEffect(() => {
  
        if (window.location.hash === "#experiments") {
  
          requestAnimationFrame(() => {
  
            document
              .getElementById("experiments")
              ?.scrollIntoView({
  
                behavior: "instant",
  
                block: "start",
  
              });
  
          });
  
        }
  
      }, []);

  return (
    <main className="min-h-screen bg-[#FCFBFF] flex items-center justify-center px-6">

      <motion.div
        initial={{
          opacity: 0,
          y: 30,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.6,
        }}
        className="w-full max-w-xl"
      >

        {/* Back */}

        <motion.button
          whileHover={{
              x:-2,
          }}
          whileTap={{
              scale:.97,
          }}
          onClick={() => {

              ui.back();

              window.location.href = "/#experiments";

          }}

          className="
          mb-12

          inline-flex

          items-center

          gap-2

          text-neutral-500

          transition

          hover:text-violet-500
          "
      >

      <ArrowLeft size={18}/>

      Back to Lab

      </motion.button>

        {/* Experiment Number */}

        <p
          className="mb-3 text-sm uppercase tracking-[0.35em] text-violet-500"
          style={{
            fontFamily: "var(--font-mono)",
          }}
        >
          🧪 EXPERIMENT 002
        </p>

        {/* Title */}

        <h1
          className="mb-6 text-6xl font-black"
          style={{
            fontFamily: "var(--font-space)",
          }}
        >
          Wrap Pop Plus
        </h1>

          <div className="mb-4 rounded-3xl border border-violet-100 bg-white/70 p-5 shadow-sm backdrop-blur">

            <p
                className="mb-2 text-sm text-neutral-500"
                style={{
                    fontFamily: "var(--font-mono)",
                }}
                >
                🌎 {globalCount.toLocaleString()} bubbles popped worldwide.
                </p>

            </div>

        {/* Description */}

        <p className="mb-10 text-xl leading-relaxed text-neutral-500">
          Pop every bubble.
          <br />
          Faster. Smoother.
          <br />
          Still no timer. No pressure.
          <br />
          But more satisfying.
        </p>

        {/* Button */}

        <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="
                rounded-full
                bg-violet-500
                px-8
                py-4
                text-lg
                font-semibold
                text-white
                shadow-xl
                hover:bg-violet-600
                transition
            "
                  onHoverStart={ui.hover}

          onClick={() => {

              ui.click();

              router.push("/wrap-popv2/play");

          }}

      >
            🫧 Begin Experiment
            </motion.button>

        {/* Tiny Note */}

        <p
          className="mt-10 text-sm text-neutral-400"
          style={{
            fontFamily: "var(--font-mono)",
          }}
        >
          Every bubble deserves to be popped.
        </p>

      </motion.div>

    </main>
  );
}