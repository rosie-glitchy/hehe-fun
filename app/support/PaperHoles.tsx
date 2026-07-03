type Props = {
  count?: number;
};

export default function PaperHoles({
  count = 8,
}: Props) {
  return (
    <div
      className="
        absolute

        left-0

        top-8

        flex

        -translate-x-1/2

        flex-col

        gap-8
      "
    >
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="
            h-5

            w-5

            rounded-full

            border

            border-[#ddd]

            bg-[#F7F4EC]
          "
        />
      ))}
    </div>
  );
}