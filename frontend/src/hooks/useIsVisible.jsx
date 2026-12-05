import { useEffect, useState } from "react";

const useIsVisible = (ref) => {
  const [isIntersecting, setIntersecting] = useState(false);
  const [hasBeenInView, setHasBeenInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !hasBeenInView) {
        setIntersecting(true);
        setHasBeenInView(true);
      }
    });

    observer.observe(ref.current);
    return () => {
      observer.disconnect();
    };
  }, [ref, hasBeenInView]);

  return isIntersecting;
};

export default useIsVisible;
