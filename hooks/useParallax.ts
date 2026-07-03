"use client";

import { useEffect } from "react";
import { useMotionValue, useSpring } from "framer-motion";

export default function useParallax(speed = 1) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const x = useSpring(mouseX, {
    stiffness: 40,
    damping: 20,
    mass: 0.5,
  });

  const y = useSpring(mouseY, {
    stiffness: 40,
    damping: 20,
    mass: 0.5,
  });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const offsetX = (e.clientX - window.innerWidth / 2) * 0.02 * speed;
      const offsetY = (e.clientY - window.innerHeight / 2) * 0.02 * speed;

      mouseX.set(offsetX);
      mouseY.set(offsetY);
    };

    window.addEventListener("mousemove", handleMove);

    return () => {
      window.removeEventListener("mousemove", handleMove);
    };
  }, [mouseX, mouseY, speed]);

  return { x, y };
}