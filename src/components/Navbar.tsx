import { useState, useEffect } from "react";
import clsx from "clsx";
import LaunchPopup from "./LaunchPopup";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollTo = (target: string) => {
    if (target === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      <nav
        className={clsx(
          "fixed top-0 left-0 w-full z-50 px-6 py-4 transition-all duration-300",
          isScrolled
            ? "bg-black/10 backdrop-blur-md border-b border-white/10"
            : "bg-transparent",
        )}
      >
        <div className="max-w-[1400px] mx-auto flex items-center justify-between text-white">
          <div className="flex items-center gap-8">
            <button
              onClick={() => handleScrollTo("top")}
              className="font-sans font-bold text-2xl tracking-tighter uppercase cursor-pointer"
            >
              The
              <span className="font-display italic font-normal normal-case">
                fume
              </span>
            </button>

            <div className="hidden md:flex gap-3">
              <NavIcon icon="home" />
              <NavIcon icon="shopping_bag" />
              <NavIcon icon="account_circle" />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <NavIcon icon="favorite" />
            <NavIcon icon="shopping_cart" />

            <div
              className="hidden md:flex items-center gap-2 pl-4 border-l border-white/20 cursor-pointer group"
              onClick={() => setIsPopupOpen(true)}
            >
              <div className="w-8 h-8 rounded-full bg-white/20 overflow-hidden border border-white/30 group-hover:border-white transition">
                {/* Placeholder for user avatar if no image */}
                <div className="w-full h-full bg-gray-400"></div>
              </div>
              <div className="text-xs leading-tight opacity-90 hidden lg:block">
                <p className="font-medium">Account</p>
                <p className="opacity-70 group-hover:opacity-100 transition">
                  Sign In
                </p>
              </div>
              <span className="material-symbols-outlined text-sm opacity-70 cursor-pointer group-hover:opacity-100 transition">
                expand_more
              </span>
            </div>
          </div>
        </div>
      </nav>

      <LaunchPopup isOpen={isPopupOpen} onClose={() => setIsPopupOpen(false)} />
    </>
  );
}

function NavIcon({ icon }: { icon: string }) {
  return (
    <button className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition duration-300 cursor-pointer">
      <span className="material-symbols-outlined text-sm">{icon}</span>
    </button>
  );
}
