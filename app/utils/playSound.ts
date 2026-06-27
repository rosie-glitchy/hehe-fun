export function playSound(
  src: string,
  volume = 0.35,
  delay = 0
) {
  setTimeout(() => {
    const audio = new Audio(src);

    audio.volume = volume;

    audio.play().catch(() => {});
  }, delay);
}