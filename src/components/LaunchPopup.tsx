import { useEffect, useState, useRef } from "react";
import gsap from "gsap";

interface LaunchPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LaunchPopup({ isOpen, onClose }: LaunchPopupProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [timeLeft, setTimeLeft] = useState<{
    years: number;
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  }>({ years: 0, days: 0, hours: 0, minutes: 0, seconds: 0 });

  // Calculate Time Remaining for 2077
  useEffect(() => {
    const targetDate = new Date("2077-01-01T00:00:00").getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        clearInterval(interval);
        return;
      }

      setTimeLeft({
        years: Math.floor(distance / (1000 * 60 * 60 * 24 * 365.25)),
        days: Math.floor(
          (distance % (1000 * 60 * 60 * 24 * 365.25)) / (1000 * 60 * 60 * 24),
        ),
        hours: Math.floor(
          (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
        ),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Animation
  useEffect(() => {
    if (isOpen) {
      gsap.fromTo(
        containerRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.5, ease: "power3.out" },
      );
      gsap.fromTo(
        contentRef.current,
        { scale: 0.9, y: 20 },
        { scale: 1, y: 0, duration: 0.5, ease: "back.out(1.7)" },
      );
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-100 bg-black/80 backdrop-blur-xl flex items-center justify-center p-6"
      onClick={onClose}
    >
      <div
        ref={contentRef}
        className="bg-forest border border-white/10 rounded-3xl p-10 md:p-14 text-center max-w-2xl w-full shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition cursor-pointer text-white"
        >
          <span className="material-symbols-outlined">close</span>
        </button>

        <h2 className="font-display italic text-5xl md:text-7xl text-white mb-2">
          Future Awaits
        </h2>
        <p className="font-sans text-gray-400 mb-10 text-lg">
          Wait for our launch
        </p>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-white">
          <TimeBox label="Years" value={timeLeft.years} />
          <TimeBox label="Days" value={timeLeft.days} />
          <TimeBox label="Hours" value={timeLeft.hours} />
          <TimeBox label="Minutes" value={timeLeft.minutes} />
          <TimeBox label="Seconds" value={timeLeft.seconds} />
        </div>
      </div>
    </div>
  );
}

function TimeBox({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex flex-col items-center bg-white/5 rounded-xl p-4 border border-white/10">
      <span className="text-3xl md:text-4xl font-sans font-bold tabular-nums">
        {value}
      </span>
      <span className="text-xs uppercase tracking-widest text-gray-500 mt-2">
        {label}
      </span>
    </div>
  );
}
