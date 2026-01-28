import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Editorial() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(textRef.current, {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: textRef.current,
          start: "top 80%",
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="border-b border-gray-200 bg-white py-20"
    >
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 px-6">
        {/* Left Side: Detail Images */}
        <div className="md:col-span-4 flex items-center justify-center gap-4 editorial-grid p-4">
          <div className="w-32 h-32 rounded-lg overflow-hidden relative group">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDB0xBqY4rN6sgBdIP9FhcZMcX8XEmTJVMKFWRrj7bY9wFUoTOgWU47X5yBcHI0NdqQ-L9J9FoBqK8Yv_uhT-MbTLoDXI4BQ8qvhaogQN07s484tuXU3L4xfcy_6fuUSgqWx0ZfW0MFkczjnrJ8xxThKc0x43T3EM02idy1yiHKUhRIIsk-9fUq_0C288CDMcfX1tkk98vuecKAdrZcOnhGT11k9tuSVw62LKu8K6fgGpTrkRHFPNV8qriCNpQd2k7JomoVmzlhGhg"
              alt="Detail 1"
              className="w-full h-full object-cover transition duration-500 group-hover:scale-110 grayscale"
            />
            <div className="absolute bottom-1 right-1 bg-white/30 backdrop-blur rounded-full p-1 flex items-center justify-center">
              <span className="material-symbols-outlined text-white text-[10px]">
                arrow_outward
              </span>
            </div>
          </div>
          <div className="w-32 h-32 rounded-lg overflow-hidden relative group mt-10">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCApPmO6a4sFGg9ScnFt2iSDjoCr5-uo6BOZ5SPxNZvtX9YBm_Ki76eHjK-Gp89PmipA8vmgh9-d_k2EkPzO5bonJwGinbDGiT08XzmGAjYa12PJ7TpKk4FDWz6dvNV4IsE0wj1kjnMHzVlLGPfss5xJLlQO6zG5Thh5Th4WVJJmeX2bkrPBx8hXYa7A272lzexln2yPyusNLZNKWgQz3pjkEdi6F-QG1J7OCHnszlaTjDqsAxcCg8I4-LbQlC2NK6U3yG556h3tWU"
              alt="Detail 2"
              className="w-full h-full object-cover transition duration-500 group-hover:scale-110 grayscale"
            />
          </div>
        </div>

        {/* Right Side: Large Typography */}
        <div className="md:col-span-8 flex items-center justify-end">
          <h2
            ref={textRef}
            className="font-sans font-bold text-5xl md:text-7xl text-gray-900 leading-none text-right uppercase tracking-tight"
          >
            Pure,{" "}
            <span className="font-display italic font-normal normal-case">
              No
            </span>
            <br />
            <span className="font-display italic font-normal normal-case">
              Compromise
            </span>
          </h2>
        </div>
      </div>
    </section>
  );
}
