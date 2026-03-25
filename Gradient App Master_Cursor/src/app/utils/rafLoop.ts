/**
 * Runs `onFrame` on each animation frame until the returned disposer runs.
 * Stops the full RAF chain (not only the first scheduled frame).
 */
export function startRafLoop(onFrame: () => void): () => void {
  let rafId = 0;
  let stopped = false;
  const tick = () => {
    if (stopped) return;
    onFrame();
    rafId = requestAnimationFrame(tick);
  };
  rafId = requestAnimationFrame(tick);
  return () => {
    stopped = true;
    cancelAnimationFrame(rafId);
  };
}
