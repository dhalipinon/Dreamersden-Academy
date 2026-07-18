"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "react-intersection-observer";
import { animate } from "framer-motion";

interface UseCountUpOptions {
  duration?: number;
  decimals?: number;
}

export function useCountUp(target: number, options: UseCountUpOptions = {}) {
  const { duration = 1.8, decimals = 0 } = options;
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.4 });
  const [value, setValue] = useState(0);
  const hasStarted = useRef(false);

  useEffect(() => {
    if (!inView || hasStarted.current) return;
    hasStarted.current = true;

    const controls = animate(0, target, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setValue(latest),
    });

    return () => controls.stop();
  }, [inView, target, duration]);

  const formatted = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: decimals,
    minimumFractionDigits: decimals,
  }).format(value);

  return { ref, formatted };
}
