"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { achievements2 } from "@/data/achievements2";
import { discoveries } from "@/data/discoveries";
import { compliments } from "@/data/compliments";
import { fakeWarnings } from "@/data/fakeWarnings";
import { hiddenAchievements } from "@/data/hiddenachievements";
import { addWrapPopV2 } from "@/lib/globalCounter";
import { useRef } from "react";
import useUISound from "@/hooks/useUISound";
import Bubble2 from "./Bubble2";

const BUBBLE_SIZE = 64;

export default function BubbleGrid2() {

  const router = useRouter();
  const ui = useUISound();

  const [count, setCount] = useState(0);

  const [pendingPops, setPendingPops] = useState(0);
  const pendingPopsRef = useRef(0);

  const [isDragging, setIsDragging] = useState(false);

  const [grid, setGrid] = useState({
    rows: 0,
    cols: 0,
  });

  const [achievement, setAchievement] =
    useState<{
    title:string;
    description:string;
    } | null>(null);

  const [discovery, setDiscovery] = useState("");
  const [compliment, setCompliment] = useState("");
  const [fakeWarning, setWarning] = useState("");

  const [floatingPlusOne, setFloatingPlusOne] = useState(0);

  const [idle,setIdle]=useState(true);
  const [recentPops,setRecentPops]=useState<number[]>([]);

  useEffect(() => {
    function calculateGrid() {
      setGrid({
        cols: Math.ceil(window.innerWidth / BUBBLE_SIZE),
        rows: Math.ceil(window.innerHeight / BUBBLE_SIZE),
      });
    }

    calculateGrid();

    window.addEventListener("resize", calculateGrid);

    return () => window.removeEventListener("resize", calculateGrid);
  }, []);

  useEffect(() => {
      const unlocked=[

  ...achievements2,

  ...hiddenAchievements,

  ].find(a=>a.count===count);

    if (unlocked) {
      setAchievement(unlocked);

      setTimeout(() => {
        setAchievement(null);
      }, 3500);
    }
  }, [count]);

  useEffect(() => {

      if (count === 0) return;

      if (count % 150 === 0) {

          const random =
          discoveries[
              Math.floor(Math.random() * discoveries.length)
          ];

          setDiscovery(random);

          setTimeout(() => {

              setDiscovery("");

          },5000);

      }

  },[count]);

  useEffect(()=>{

      if(count===0) return;

      if(count%100===0){

          const random=
          compliments[
              Math.floor(Math.random()*compliments.length)
          ];

          setCompliment(random);

          setTimeout(()=>{

              setCompliment("");

          },3500);

      }

  },[count]);

  useEffect(()=>{

      const interval=setInterval(()=>{

          const random=

          fakeWarnings[
              Math.floor(
                  Math.random()*fakeWarnings.length
              )
          ];

          setWarning(random);

          setTimeout(()=>{

              setWarning("");

          },4500);

      },180000);

      return()=>clearInterval(interval);

  },[]);

  useEffect(()=>{

    function handle(){

    if(document.visibilityState==="visible"){

    setDiscovery(

    "Welcome back. The bubbles missed you."

    );

    }

    }

    document.addEventListener(

    "visibilitychange",

    handle

    );

    return()=>{

    document.removeEventListener(

    "visibilitychange",

    handle

    );

    };

    },[]);

useEffect(() => {

    const interval = setInterval(async () => {

        if (pendingPopsRef.current === 0) return;

        await addWrapPopV2(pendingPopsRef.current);

        pendingPopsRef.current = 0;

        setPendingPops(0);

    },30000);

    return ()=>clearInterval(interval);

},[]);

  const total = grid.rows * grid.cols;

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-[#FCFBFF] select-none">

      {/* ---------------- HEADER ---------------- */}

      <div className="fixed inset-x-0 top-6 z-40 flex justify-between px-6">

        {/* BACK */}

        <motion.div
          whileHover={{
            y: -2,
            scale: 1.03,
          }}
          whileTap={{
            scale: .97,
          }}
          onClick={() => {

              ui.back();

              router.back();

          }}
          className="fixed top-6 left-6 z-50"
        >
          <Link
            href="/wrap-popv1/page"
            className="
            flex
            items-center
            gap-2

            rounded-full

            border
            border-white/60

            bg-white/45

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

          bg-white/45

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
            POPPED
          </p>

          <motion.h2
            key={count}
            initial={{
              scale: 1.25,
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
            Next badge in{" "}
            {Math.max(
              0,
              (achievements2.find((a) => a.count > count)?.count ?? count) -
                count
            )}
          </p>
        </motion.div>
      </div>

      {/* ---------- ACHIEVEMENT ---------- */}

      <AnimatePresence>

        {achievement && (

          <motion.div

            initial={{
              y: -80,
              opacity: 0,
            }}

            animate={{
              y: 25,
              opacity: 1,
            }}

            exit={{
              y: -80,
              opacity: 0,
            }}

            className="
            fixed

            left-1/2

            top-0

            z-50

            -translate-x-1/2

            rounded-3xl

            border
            border-violet-200

            bg-white/70

            px-7
            py-5

            backdrop-blur-3xl

            shadow-xl
            "
          >
            <p className="text-xs uppercase tracking-[0.3em] text-violet-500">
              Achievement Unlocked
            </p>

            <h3 className="mt-2 text-2xl font-black">

            {achievement.title}

            </h3>

            <p className="mt-2 text-neutral-500">

            {achievement.description}

            </p>
          </motion.div>

        )}

      </AnimatePresence>

      {/* ---------- +1 ---------- */}

      <AnimatePresence>

        {floatingPlusOne > 0 && (

          <motion.div

            key={floatingPlusOne}

            initial={{
              opacity: 1,
              y: 0,
            }}

            animate={{
              opacity: 0,
              y: -40,
            }}

            exit={{
              opacity: 0,
            }}

            transition={{
              duration: .7,
            }}

            className="
            pointer-events-none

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

      {/* ---------- GRID ---------- */}

      <div
        onPointerDown={() => setIsDragging(true)}

        onPointerUp={() => setIsDragging(false)}

        onPointerLeave={() => setIsDragging(false)}

        className="grid h-full w-full place-items-center"
        style={{
          gridTemplateColumns: `repeat(${grid.cols}, ${BUBBLE_SIZE}px)`,
        }}
      >
        {Array.from({ length: total }).map((_, index) => (

          <Bubble2
            key={index}
            onPop={async() => {
              setCount((c) => c + 1);

              setFloatingPlusOne(Date.now());

              await addWrapPopV2(1);
            }}
            isDragging={isDragging}
          />

        ))}
    </div>
    </main>
  );
}