// Sequence of 151 frames for scrollytelling canvas animation
export const FRAME_COUNT = 151;

export const frameImages: string[] = Array.from({ length: FRAME_COUNT }, (_, i) => {
  const paddedIndex = String(i).padStart(3, "0");
  return `/sequences/frame_${paddedIndex}_delay-0.033s.png`;
});
