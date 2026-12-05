
import { useEffect, useState } from "react";

const useScrollProgress = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let ticking = false;

    const updateScrollProgress = () => {
      if (ticking) return;

      ticking = true;

      window.requestAnimationFrame(() => {
        const scrollTop =
          window.scrollY ||
          document.documentElement.scrollTop;

        const scrollHeight =
          document.documentElement.scrollHeight -
          window.innerHeight;

        const progress =
          scrollHeight > 0
            ? Math.min(Math.max(scrollTop / scrollHeight, 0), 1)
            : 0;

        setScrollProgress(progress);
        ticking = false;
      });
    };

    updateScrollProgress();

    window.addEventListener("scroll", updateScrollProgress, {
      passive: true,
    });

    window.addEventListener("resize", updateScrollProgress);

    return () => {
      window.removeEventListener("scroll", updateScrollProgress);
      window.removeEventListener("resize", updateScrollProgress);
    };
  }, []);

  return {
    progress: scrollProgress,
    percentage: Math.round(scrollProgress * 100),
  };
};

export default useScrollProgress;
