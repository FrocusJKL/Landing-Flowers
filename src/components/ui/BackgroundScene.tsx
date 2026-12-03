import { lazy, Suspense, useEffect, useState } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const PetalsScene = lazy(() => import("@/three/PetalsScene"));

function useDocumentHidden(): boolean {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const update = () => {
      setHidden(document.visibilityState === "hidden");
    };

    update();
    document.addEventListener("visibilitychange", update);

    return () => {
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return hidden;
}

export function BackgroundScene() {
  const mobile = useMediaQuery("(max-width: 767px)");
  const reducedMotion = usePrefersReducedMotion();
  const documentHidden = useDocumentHidden();
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    if (typeof window.requestIdleCallback === "function") {
      const idle = window.requestIdleCallback(
        () => {
          setShouldLoad(true);
        },
        { timeout: 1800 },
      );
      return () => {
        window.cancelIdleCallback(idle);
      };
    }

    const timeout = window.setTimeout(() => {
      setShouldLoad(true);
    }, 900);
    return () => {
      window.clearTimeout(timeout);
    };
  }, []);

  if (!shouldLoad) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden [mask-image:radial-gradient(120%_90%_at_50%_18%,black_0%,black_52%,transparent_100%)] opacity-[0.42] select-none"
    >
      <Suspense fallback={null}>
        <PetalsScene mobile={mobile} reduced={reducedMotion} hidden={documentHidden} />
      </Suspense>
    </div>
  );
}
