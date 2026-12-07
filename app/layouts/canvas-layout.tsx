import { Canvas } from "@react-three/fiber";
import { View } from "@react-three/drei";
import { Outlet } from "react-router";
import { Suspense, useRef } from "react";
import { FrameLimiter } from "~/components/frame-limiter";
import { ScrollSync } from "~/components/scroll-sync";
import { useIsMobile } from "~/hooks/use-mobile";

export default function CanvasLayout() {
  const containerRef = useRef<HTMLDivElement>(null!);
  const isMobile = useIsMobile();

  return (
    <div
      ref={containerRef}
      className="relative min-h-dvh w-full flex flex-col"
    >
      {/* Normal HTML */}
      <Outlet />

      {/* Scroll Synchronizer to Prevent 3D Model lag on desktop */}
      <ScrollSync />

      {/* Global Canvas */}
      <Canvas
        eventSource={containerRef}
        camera={{ fov: 15, position: [0, 0, 20] }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: 10,
          pointerEvents: "none",
        }}
        gl={{
          antialias: true,
          powerPreference: isMobile ? "default" : "high-performance",
        }}
        dpr={[1, 2]}
        frameloop="never"
      >
        <FrameLimiter fps={60} />
        <Suspense fallback={null}>
          <View.Port />
        </Suspense>
      </Canvas>
    </div>
  );
}
