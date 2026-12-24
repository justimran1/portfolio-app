import { useEffect, useRef } from "react";

const motionAllowed = typeof window !== "undefined"
  && typeof document !== "undefined"
  && "IntersectionObserver" in window
  && (typeof window.matchMedia !== "function" || !window.matchMedia("(prefers-reduced-motion: reduce)").matches);

if (motionAllowed) {
  document.documentElement.dataset.scrollMotion = "enabled";
}

const observer = motionAllowed
  ? new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      rootMargin: "0px 0px -7% 0px",
      threshold: 0.12,
    })
  : null;

export default function ScrollReveal({
  as: Element = "div",
  children,
  className = "",
  delay = 0,
  variant = "rise",
  style,
  ...props
}) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || !observer) return undefined;

    observer.observe(element);
    return () => observer.unobserve(element);
  }, []);

  return (
    <Element
      {...props}
      ref={ref}
      className={`scroll-reveal scroll-reveal--${variant} ${className}`.trim()}
      style={{ ...style, "--reveal-delay": `${delay}ms` }}
    >
      {children}
    </Element>
  );
}
