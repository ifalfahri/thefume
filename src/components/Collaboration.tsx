import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Collaboration() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const leftTextRef = useRef<HTMLDivElement>(null);
  const rightTextRef = useRef<HTMLDivElement>(null);
  const bottleRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Background Scale
      gsap.fromTo(
        bgRef.current,
        { scale: 2 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );

      // Text Parallax (Up to Down slightly)
      gsap.fromTo(
        [leftTextRef.current, rightTextRef.current],
        { scale: 0.5 },
        {
          scale: 1.1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );

      // Center Image Filter Change
      gsap.fromTo(
        bottleRef.current,
        { filter: "grayscale(50%) contrast(125%)" },
        {
          filter: "grayscale(0%) contrast(100%)",
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top center",
            end: "center center",
            scrub: true,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-[80vh] w-full overflow-hidden bg-gray-200"
    >
      <img
        ref={bgRef}
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKcOUK-T2Ckx-rf2PdJs3GxpfzHT-d6vvY4cRFfwnMnzA0nEIRKogYocEEcUBxzUDJQbT1ZvurIOa_yasfuBvFjuf40m5BEzWBUMAlzJD9CjrzZCdGGmOlzR5F0KamV5y9Nn219k8Yr5m-jaOLksAbs2lL2Vnsfv9BIkXeJS2s-D7aVnPBrz02nVNc2p928kPnUefh_z-k4nC4BSshxQh9fxRNBsEsYshPvStbY6z_izgApjeKNe9s-_e6gQkfoNhpmttJAsYnap0"
        alt="Nature Scene Misty Mountains"
        className="w-full h-full object-cover object-center scale-100 will-change-transform"
      />
      <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-black/20"></div>

      <div className="absolute inset-0 flex flex-col justify-center items-center">
        <div className="w-full max-w-[1400px] px-6 grid grid-cols-1 md:grid-cols-3 items-center">
          <div className="text-left" ref={leftTextRef}>
            <h2 className="font-sans font-bold text-6xl md:text-8xl text-white mix-blend-overlay opacity-40">
              THEFUME x
            </h2>
          </div>

          <div className="flex justify-center mt-10 md:mt-0 relative">
            <div className="relative w-64 h-80 overflow-hidden rounded-t-full rounded-b-lg shadow-2xl">
              <div className="absolute inset-0 bg-white/20 backdrop-blur-md"></div>
              <img
                ref={bottleRef}
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCtwTBvglNiTVAGDYNpn4OH1JgKuBdrBh8NLN4heP50Pv-WHfTgTHB_Mky0VxqjOaiZqaxxOt_L3EWMVx12eR58L8NEVpGypwYmD3aPym_3_3ZgqLivX_vJQf_5gf9jBhEe8LATApn4iiQ8HIdTBwNMLHJHnggkW-zEgoFGJ9XVxJUI2EF-XZvzJTb2RbEN4O8iM_92xgZ62WkfMEkFbjGevuI_OhH7a82qXTNeQ3h8RdJu_Xo8lrugiur4N1FZesLxckprg-_n8Ew"
                alt="Collab Bottle"
                className="relative z-10 w-full h-full object-cover grayscale contrast-125 will-change-filter"
              />
              <div className="absolute bottom-4 left-0 w-full text-center z-20">
                <p className="text-white text-xs font-serif italic drop-shadow-md">
                  Orchid & Hint Vanilla
                </p>
              </div>
            </div>
            <div className="absolute top-10 w-full flex justify-between px-8 text-white opacity-70 text-sm font-medium mix-blend-overlay">
              <span>EDP Parfum</span>
              <span>Aurabelle</span>
            </div>
          </div>

          <div className="text-right mt-10 md:mt-0" ref={rightTextRef}>
            <h2 className="font-display italic text-6xl md:text-8xl text-white mix-blend-overlay opacity-40">
              Nature
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}
