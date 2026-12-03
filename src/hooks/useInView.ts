import { useEffect, useRef, useState } from "react";

type UseInViewOptions = {
  once?: boolean;
  amount?: number;
  margin?: string;
};

export function useInView<T extends Element>({
  once = true,
  amount = 0.16,
  margin = "0px 0px -8% 0px",
}: UseInViewOptions = {}) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(() => {
    return typeof IntersectionObserver === "undefined";
  });

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold: amount, rootMargin: margin },
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
    };
  }, [amount, margin, once]);

  return { ref, inView };
}
