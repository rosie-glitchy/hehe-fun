"use client";

type Props = {
  left: number;
  top: number;
  height: number;
};

export default function WaterTrail({
  left,
  top,
  height,
}: Props) {
  return (
    <div
      style={{
        left: `${left}%`,
        top: `${top}%`,
        height,
      }}
      className="
        absolute

        w-[2px]

        rounded-full

        bg-gradient-to-b

        from-white/30

        via-white/10

        to-transparent

        blur-[1px]

        pointer-events-none
      "
    />
  );
}