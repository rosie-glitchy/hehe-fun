"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Coffee } from "lucide-react";
import CoffeeModal from "./CoffeeModal";
import coffeeMessages from "@/data/coffeeMessages";

export default function FloatingCoffeeButton() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const random =
      coffeeMessages[
        Math.floor(Math.random() * coffeeMessages.length)
      ];

    setMessage(random);
  }, []);

  return (
    <>
      {/* Floating Button */}
      <motion.button
        initial={{
          opacity: 0,
          y: 30,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        whileHover={{
          scale: 1.04,
        }}
        whileTap={{
          scale: 0.96,
        }}
        transition={{
          duration: 0.35,
        }}
        onClick={() => setOpen(true)}
        className="
          fixed
          bottom-6
          right-6
          z-50

          flex
          items-center
          gap-3

          rounded-full

          border
          border-white/60

          bg-white/70

          px-5
          py-3

          backdrop-blur-2xl

          shadow-[0_12px_35px_rgba(0,0,0,.12)]

          transition
        "
      >
        <div
          className="
            flex
            h-10
            w-10

            items-center
            justify-center

            rounded-full

            bg-violet-100
          "
        >
          <Coffee
            size={18}
            className="text-violet-600"
          />
        </div>

        <div className="text-left">
          <p className="text-xs uppercase tracking-[0.2em] text-violet-500">
            LAB
          </p>

          <p className="text-sm font-semibold">
            {message}
          </p>
        </div>
      </motion.button>

      {/* Modal */}
      <CoffeeModal
        open={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
}