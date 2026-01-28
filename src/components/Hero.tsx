import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textTitleRef = useRef<HTMLHeadingElement>(null);
  const textSubtitleRef = useRef<HTMLHeadingElement>(null);
  const contextRef = useRef<CanvasRenderingContext2D | null>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const frameCount = 74; // Adjust based on extracted frames count (0-73 = 74 frames)

  useEffect(() => {
    // Preload images
    const currentFrame = { index: 0 };
    const loadImages = () => {
      for (let i = 0; i < frameCount; i++) {
        const img = new Image();
        img.src = `/sequence/frame_${i.toString().padStart(3, "0")}.webp`;
        imagesRef.current.push(img);
      }
    };
    loadImages();

    // Canvas render function
    const render = () => {
      const canvas = canvasRef.current;
      const ctx = contextRef.current;
      if (!canvas || !ctx) return;

      const img = imagesRef.current[Math.round(currentFrame.index)];
      if (img && img.complete) {
        // Draw image cover
        const canvasRatio = canvas.width / canvas.height;
        const imgRatio = img.width / img.height;
        let drawWidth, drawHeight, offsetX, offsetY;

        if (imgRatio > canvasRatio) {
          drawHeight = canvas.height;
          drawWidth = img.width * (canvas.height / img.height);
          offsetX = (canvas.width - drawWidth) / 2;
          offsetY = 0;
        } else {
          drawWidth = canvas.width;
          drawHeight = img.height * (canvas.width / img.width);
          offsetX = 0;
          offsetY = (canvas.height - drawHeight) / 2;
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
      }
    };

    // Initialize Canvas Context
    if (canvasRef.current) {
      contextRef.current = canvasRef.current.getContext("2d");
      // Initial render try
      imagesRef.current[0].onload = render;
    }

    // Handle Resize
    const handleResize = () => {
      if (canvasRef.current && containerRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
        render();
      }
    };
    window.addEventListener("resize", handleResize);
    handleResize();

    const ctx = gsap.context(() => {
      // ScrollTrigger for Frame Sequence
      gsap.to(currentFrame, {
        index: frameCount - 1,
        ease: "none",
        roundProps: "index",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom bottom", // scrub over the pinned distance
          scrub: 0.5,
          onUpdate: render,
        },
      });

      // Pinning (handled by CSS sticky, but we can enforce if needed or just rely on CSS)
      // CSS sticky is sufficient if 200vh parent + 100vh sticky child.
    }, containerRef);

    return () => {
      ctx.revert();
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full h-[200vh] bg-forest text-white"
    >
      {/* Sticky Container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-end pb-20 pt-32">
        {/* Canvas Background */}
        <canvas ref={canvasRef} className="absolute inset-0 z-0 bg-forest" />

        <div className="absolute inset-0 bg-black/20 pointer-events-none z-0"></div>

        {/* Content Overlays - Fixed position relative to sticky container so they 'follow' */}
        <div className="relative z-10 px-6 md:px-12 w-full max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 items-end pointer-events-none">
          <div className="md:col-span-5 mb-10 md:mb-0 pointer-events-auto">
            <p
              ref={textSubtitleRef}
              className="text-white/80 font-sans text-lg md:text-xl mb-4 leading-none"
            >
              The Essence of <br />
              <span className="font-serif italic">Magic</span>
            </p>
            <h1
              ref={textTitleRef}
              className="text-white text-7xl md:text-9xl tracking-tighter leading-none"
            >
              <span className="font-sans font-bold block">The</span>
              <span className="font-display italic font-light block -mt-4 md:-mt-8 ml-2 md:ml-4">
                fume
              </span>
            </h1>
          </div>

          <div className="md:col-span-7 flex flex-col items-end relative pointer-events-auto">
            <h2 className="font-display italic text-white text-6xl md:text-8xl mb-10 opacity-80 mix-blend-overlay hidden leading-none tracking-tighter md:block">
              Liquid Glass
            </h2>

            <div className="absolute bottom-4 right-0 md:static md:w-full md:flex md:justify-end">
              <button className="bg-accent hover:bg-orange-600 text-white px-6 py-1 pr-1 rounded-full flex items-center gap-3 transition-all transform hover:scale-105 shadow-lg shadow-orange-900/20 border border-white/10 cursor-pointer">
                <span className="font-medium font-sans">Discover Scents</span>
                <div className="p-3 rounded-full bg-zinc-900 flex items-center justify-center">
                  <span className="material-symbols-outlined text-sm">
                  arrow_outward
                </span>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Floating Tags */}
        <div className="absolute top-32 left-10 md:left-20 z-10 flex flex-wrap gap-2 max-w-xs pointer-events-none">
          {["Crystalline", "Ozone", "Musk"].map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full border border-white/20 text-white text-xs bg-white/5 backdrop-blur-sm"
            >
              {tag}
            </span>
          ))}
          <span className="material-symbols-outlined text-white/50 text-sm rotate-45">
            arrow_outward
          </span>
          <span className="px-3 py-1 rounded-full border border-white/20 text-white text-xs bg-white/5 backdrop-blur-sm">
            Silica
          </span>
          <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs border border-white/30">
            Refraction
          </span>
        </div>

        {/* Glass Panel */}
        <div className="absolute top-32 right-10 md:right-20 z-10 w-48 glass-panel rounded-xl p-3 hidden lg:block pointer-events-auto">
          <p className="text-white text-xs font-serif italic mb-2">
            Eau De Parfum
          </p>
          <div className="w-full h-32 rounded bg-white/10 mb-2 overflow-hidden relative">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDp2XK7wsWrheppD82GyhrBSmcxgGgupI5a7hG__o08zLfv8R6_VugyiVmHNOE5vSTeEIAkTeHRywR6s1E01cHwR70K0Up7QsPBXY7uRAh2VSWpxrSwtxjfb6_4PyP_-T7Aki5a-LHef-rET31vVM_-khdGkUajSsVTKDnQiLaoSrZwUtAfik7_m_EYiiF0Sqdw1s2Udkspo6Ju2XCmWT3sOX_x8mKUBY0eFxroRJJu589mZ-MJ_Jd-RrFKUbSveDZDnwwjYfDRPTg"
              alt="Small Bottle Preview"
              className="w-full h-full object-cover opacity-90"
            />
          </div>
          <div className="flex justify-between items-center text-white text-[10px]">
            <span>Pure Extract</span>
            <div className="flex items-center gap-1 opacity-70">
              <span>Glass</span>
              <span className="material-symbols-outlined text-[10px]">
                arrow_outward
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
