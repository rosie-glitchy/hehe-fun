"use client";

import { playSound } from "../utils/playSound";

export default function useUISound() {

  return {

    hover: () =>
      playSound("/sounds/ui-hover.mp3", 0.12),

    click: () =>
      playSound("/sounds/ui-click.mp3", 0.22),

    back: () =>
      playSound("/sounds/ui-back.mp3", 0.2),

    card: () =>
      playSound("/sounds/ui-card-hover.mp3", 0.12),

  };

}