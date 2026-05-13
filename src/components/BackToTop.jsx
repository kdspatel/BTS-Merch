// BackToTop.jsx
import { useEffect, useState } from "react";
import { ChevronUpIcon } from "@heroicons/react/24/solid";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setVisible(window.scrollY > 200);
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      onClick={scrollToTop}
      aria-label="Back to top"
      className={`
        fixed z-50 
        bottom-6 right-4 md:bottom-8 md:right-8
        w-12 h-12 md:w-14 md:h-14
        rounded-full
        flex items-center justify-center
        
        bg-gradient-to-r from-purple-600 to-pink-400
        text-white
        
        shadow-lg
        transition-all duration-300
        
        hover:scale-110 
        hover:shadow-[0_0_20px_rgba(168,85,247,0.8)]
        
        ${visible ? "opacity-100" : "opacity-0 pointer-events-none"}
      `}
    >
      <ChevronUpIcon className="w-6 h-6 md:w-7 md:h-7" />
    </button>
  );
}