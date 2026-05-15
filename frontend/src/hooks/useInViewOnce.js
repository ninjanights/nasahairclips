import { useEffect, useRef, useState } from "react";

function useInViewOnce({ rootMargin = "240px" } = {}) {
  const ref = useRef(null);
  const [hasEnteredView, setHasEnteredView] = useState(false);

  useEffect(() => {
    if (hasEnteredView || !ref.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEnteredView(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );

    observer.observe(ref.current);

    return () => observer.disconnect();
  }, [hasEnteredView, rootMargin]);

  return { ref, hasEnteredView };
}

export { useInViewOnce };
