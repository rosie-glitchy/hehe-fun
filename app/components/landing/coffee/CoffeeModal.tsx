"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Coffee, X } from "lucide-react";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function CoffeeModal({
  open,
  onClose,
}: Props) {
  return (
    <AnimatePresence>
      {open && (
        <>
          {/* BACKDROP */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-[999] bg-black/20 backdrop-blur-sm"
          />

          {/* MODAL */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.92,
              y: 20,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.92,
              y: 20,
            }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 22,
            }}
            className="
              fixed
              left-1/2
              top-1/2
              z-[1000]

              w-[92%]
              max-w-md

              -translate-x-1/2
              -translate-y-1/2

              rounded-3xl

              border
              border-white/60

              bg-white/80

              p-8

              backdrop-blur-3xl

              shadow-2xl
            "
          >
            {/* Close */}
            <button
              onClick={onClose}
              className="
                absolute
                right-5
                top-5

                rounded-full

                p-2

                transition

                hover:bg-neutral-100
              "
            >
              <X size={18} />
            </button>

            {/* Icon */}
            <div
              className="
                mb-5

                flex
                h-16
                w-16

                items-center
                justify-center

                rounded-2xl

                bg-violet-100
              "
            >
              <Coffee
                className="text-violet-600"
                size={30}
              />
            </div>

            {/* Title */}
            <h2
              className="text-3xl font-bold"
              style={{
                fontFamily: "var(--font-space)",
              }}
            >
              Support the Lab
            </h2>

            {/* Description */}
            <p className="mt-5 leading-8 text-neutral-600">
              Every experiment inside{" "}
              <strong>hehe.</strong> is built during
              random bursts of curiosity,
              boredom, and way too many ideas.
            </p>

            <p className="mt-4 leading-8 text-neutral-600">
              If today's experiment made you smile,
              consider buying the scientist
              a coffee.
              ☕💜
            </p>

            {/* Buttons */}
            <div className="mt-8 flex gap-3">
              <button
                onClick={() => {
                  window.open(
                    "https://buymeacoffee.com/itsrosie",
                    "_blank"
                  );
                }}
                className="
                  flex-1

                  rounded-full

                  bg-violet-500

                  px-6
                  py-3

                  font-semibold

                  text-white

                  transition

                  hover:scale-[1.02]
                  hover:bg-violet-600
                "
              >
                Buy Me a Coffee
              </button>

              <button
                onClick={onClose}
                className="
                  rounded-full

                  border
                  border-neutral-200

                  px-6
                  py-3

                  transition

                  hover:bg-neutral-100
                "
              >
                Maybe Later
              </button>
            </div>

            {/* Footer */}
            <p className="mt-6 text-center text-xs text-neutral-400">
              Every coffee helps fund future experiments. 🧪
            </p>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}