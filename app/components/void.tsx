import gsap from "gsap";
import { useEffect, useRef } from "react";
import { useIsMobile } from "~/hooks/use-mobile";

interface VoidProps {
  pattern: string;
  speed?: number;
  size?: number;
  textureSize?: number;
  textureAngle?: number;
}

export function Void({
  pattern,
  speed = 1,
  size = 50,
  textureSize = 200,
  textureAngle = 45,
}: VoidProps) {
  const leftDivRef = useRef<HTMLDivElement>(null);
  const rightDivRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();

  useEffect(() => {
    if (isMobile || !leftDivRef.current || !rightDivRef.current) return;

    const leftLoop = gsap.to(leftDivRef.current, {
      backgroundPositionX: `-${textureSize}`,
      ease: "none",
      duration: (textureSize / 50) * speed,
      repeat: -1,
    });

    const rightLoop = gsap.to(rightDivRef.current, {
      backgroundPositionX: `+${textureSize}`,
      ease: "none",
      duration: (textureSize / 50) * speed,
      repeat: -1,
    });

    return () => {
      leftLoop.kill();
      rightLoop.kill();
    };
  }, [isMobile, speed, textureSize]);

  // Lightweight static PS2-inspired purple-to-black void on mobile to avoid per-frame 200vw repaints.
  if (isMobile) {
    return (
      <div
        className="fixed inset-0 w-full h-full z-back-max pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 130% 75% at 50% 0%, #581c87 0%, #2e1065 40%, #090214 78%, #000000 100%)",
        }}
      />
    );
  }

  return (
    <div className="flex flex-row w-full h-full bg-black fixed inset-0 z-back-max">
      <div
        className="relative overflow-hidden h-full bg-gradient-to-r from-[#581c87] via-[#3b0764] to-black mask-[linear-gradient(to_right,black_25%,rgba(0,0,0,0.75)_55%,transparent_100%)] perspective-midrange"
        style={{ minWidth: `${size / 2}%` }}
      >
        <div
          ref={leftDivRef}
          className="absolute w-[200vw] h-[200vh] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-repeat origin-center opacity-65"
          style={{
            backgroundImage: `url('${pattern}')`,
            backgroundSize: `${textureSize}px ${textureSize}px`,
            transform: `rotateY(${textureAngle}deg)`,
          }}
        />
      </div>

      <div className="h-full w-full transparent"></div>

      <div
        className="relative overflow-hidden h-full bg-gradient-to-l from-[#581c87] via-[#3b0764] to-black mask-[linear-gradient(to_left,black_25%,rgba(0,0,0,0.75)_55%,transparent_100%)] perspective-midrange"
        style={{ minWidth: `${size / 2}%` }}
      >
        <div
          ref={rightDivRef}
          className="absolute w-[200vw] h-[200vh] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-repeat origin-center opacity-65"
          style={{
            backgroundImage: `url('${pattern}')`,
            backgroundSize: `${textureSize}px ${textureSize}px`,
            transform: `rotateY(-${textureAngle}deg)`,
          }}
        />
      </div>
    </div>
  );
}
