import "lenis/dist/lenis.css";
import Lenis from "lenis";
import { useEffect } from "react";
import { useIsMobile } from "~/hooks/use-mobile";

export function ScrollSync() {
  const isMobile = useIsMobile();

  useEffect(() => {
    const lenis = new Lenis({
      lerp: isMobile ? 0.12 : 0.05,
      syncTouch: true,
      syncTouchLerp: 0.1,
      touchMultiplier: 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      wheelMultiplier: 1,
    });

    let frameId = 0;
    function raf(time: number) {
      lenis.raf(time);
      frameId = requestAnimationFrame(raf);
    }

    frameId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(frameId);
      lenis.destroy();
    };
  }, [isMobile]);

  return null;
}
