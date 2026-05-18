import { useEffect, useRef, useCallback } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const posRef = useRef({ x: 0, y: 0 });
  const ringPosRef = useRef({ x: 0, y: 0 });

  const isTouchDevice =
    typeof window !== "undefined" &&
    ("ontouchstart" in window || navigator.maxTouchPoints > 0);

  const moveDot = useCallback((x: number, y: number) => {
    posRef.current = { x, y };
  }, []);

  const animate = useCallback(() => {
    // Ring follows with lerp
    ringPosRef.current.x += (posRef.current.x - ringPosRef.current.x) * 0.15;
    ringPosRef.current.y += (posRef.current.y - ringPosRef.current.y) * 0.15;

    if (dotRef.current) {
      dotRef.current.style.left = `${posRef.current.x}px`;
      dotRef.current.style.top = `${posRef.current.y}px`;
    }
    if (ringRef.current) {
      ringRef.current.style.left = `${ringPosRef.current.x}px`;
      ringRef.current.style.top = `${ringPosRef.current.y}px`;
    }

    rafRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    if (isTouchDevice) return;

    const handleMouseMove = (e: MouseEvent) => {
      moveDot(e.clientX, e.clientY);
    };

    const handleMouseEnter = () => {
      if (dotRef.current) dotRef.current.style.opacity = "1";
      if (ringRef.current) ringRef.current.style.opacity = "0.5";
    };

    const handleMouseLeave = () => {
      if (dotRef.current) dotRef.current.style.opacity = "0";
      if (ringRef.current) ringRef.current.style.opacity = "0";
    };

    const handleHoverStart = () => {
      if (ringRef.current) ringRef.current.classList.add("hovering");
    };

    const handleHoverEnd = () => {
      if (ringRef.current) ringRef.current.classList.remove("hovering");
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("mouseleave", handleMouseLeave);

    // Hover on interactive elements
    const interactiveSelector = 'a, button, [role="button"], input, textarea, select, [tabindex]:not([tabindex="-1"])';
    const interactiveElements = document.querySelectorAll(interactiveSelector);
    const observer = new MutationObserver(() => {
      document.querySelectorAll(interactiveSelector).forEach((el) => {
        el.addEventListener("mouseenter", handleHoverStart);
        el.addEventListener("mouseleave", handleHoverEnd);
      });
    });

    interactiveElements.forEach((el) => {
      el.addEventListener("mouseenter", handleHoverStart);
      el.addEventListener("mouseleave", handleHoverEnd);
    });

    observer.observe(document.body, { childList: true, subtree: true });

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseleave", handleMouseLeave);
      observer.disconnect();
      cancelAnimationFrame(rafRef.current);
      interactiveElements.forEach((el) => {
        el.removeEventListener("mouseenter", handleHoverStart);
        el.removeEventListener("mouseleave", handleHoverEnd);
      });
    };
  }, [isTouchDevice, moveDot, animate]);

  if (isTouchDevice) return null;

  return (
    <>
      <div ref={dotRef} className="custom-cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="custom-cursor-ring" aria-hidden="true" />
    </>
  );
}
