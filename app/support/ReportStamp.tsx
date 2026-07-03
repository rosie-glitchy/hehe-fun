"use client";

import { motion } from "framer-motion";

export default function ReportStamp() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        rotate: -18,
        scale: .8,
      }}
      animate={{
        opacity: .18,
        rotate: -12,
        scale: 1,
      }}
      transition={{
        delay: .4,
        duration: .7,
      }}
      className="
        pointer-events-none

        absolute

        right-10
        bottom-10

        flex
        h-44
        w-44

        items-center
        justify-center

        rounded-full

        border-[6px]
        border-violet-500
      "
    >
      <div
        className="
          flex
          h-36
          w-36

          flex-col

          items-center
          justify-center

          rounded-full

          border-2
          border-violet-500
        "
      >
        <p
          className="
            text-[11px]
            font-bold
            tracking-[0.35em]
            text-violet-600
          "
        >
          APPROVED
        </p>

        <h2
          className="
            mt-2
            text-xl
            font-black
            text-violet-600
          "
        >
          hehe.
        </h2>

        <p
          className="
            mt-2
            text-[10px]
            tracking-[0.3em]
            text-violet-600
          "
        >
          LABS
        </p>
      </div>
    </motion.div>
  );
}