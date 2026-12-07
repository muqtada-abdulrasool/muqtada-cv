import { View } from "@react-three/drei";
import {
  Suspense,
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react";
import { useIsMobile } from "~/hooks/use-mobile";

interface LazyViewProps extends ComponentProps<typeof View> {
  /** Extra margin around the viewport to start mounting the 3D view early. */
  rootMargin?: string;
  /** Whether to unmount the 3D view once it scrolls away. Defaults to true on mobile to keep GPU memory low. */
  unmountWhenOffscreen?: boolean;
  /** Optional HTML fallback rendered inside the placeholder box while inactive. */
  fallback?: ReactNode;
}

export default function LazyView({
  children,
  className = "",
  style,
  rootMargin,
  unmountWhenOffscreen,
  fallback = null,
  ...viewProps
}: LazyViewProps) {
  const isMobile = useIsMobile();
  const shouldUnmount = unmountWhenOffscreen ?? isMobile;
  const margin = rootMargin ?? (isMobile ? "180px 0px" : "350px 0px");

  const wrapperRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (!shouldUnmount) {
            observer.disconnect();
          }
        } else if (shouldUnmount) {
          setIsVisible(false);
        }
      },
      { rootMargin: margin },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [margin, shouldUnmount]);

  return (
    <div ref={wrapperRef} className={`relative ${className}`} style={style}>
      {isVisible ? (
        <View className="w-full h-full" {...viewProps}>
          <Suspense fallback={null}>{children}</Suspense>
        </View>
      ) : (
        fallback
      )}
    </div>
  );
}
