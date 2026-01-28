import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        setLoaded(true);
        onComplete();
      },
    });

    tl.to(textRef.current, {
      y: 0,
      opacity: 1,
      duration: 1,
      ease: "power3.out",
      delay: 0.2,
    }).to(containerRef.current, {
      yPercent: -100,
      duration: 1.2,
      ease: "power4.inOut",
      delay: 0.5,
    });
  }, [onComplete]);

  if (loaded) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-100 bg-forest flex items-center justify-center text-white"
    >
      <div className="overflow-hidden">
        <h1
          ref={textRef}
          className="text-6xl md:text-9xl font-display italic translate-y-full opacity-0"
        >
          Thefume
        </h1>
      </div>
    </div>
  );
}
