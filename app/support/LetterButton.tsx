"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";

export default function LetterButton() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 30,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
      }}
      className="flex justify-center pt-6"
    >
      <Link
        href="/letter"
        className="
        group

        flex
        items-center
        gap-3

        rounded-full

        border
        border-violet-200

        bg-white/70

        px-8
        py-4

        backdrop-blur-xl

        shadow-lg

        transition-all

        hover:-translate-y-1
        hover:shadow-xl
        "
      >
        <Mail
          size={20}
          className="text-violet-500"
        />

        <span className="font-semibold">
          Read a Letter from Rosie
        </span>

        <span
          className="
          transition-transform

          group-hover:translate-x-1
          "
        >
          →
        </span>
      </Link>
    </motion.div>
  );
}