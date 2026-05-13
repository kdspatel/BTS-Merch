import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Hero() {
  const navigate = useNavigate();
  const [openVideo, setOpenVideo] = useState(false);

  const goTo = (path, id = null) => {
    navigate(path);

    if (id) {
      setTimeout(() => {
        const el = document.querySelector(id);
        if (el) {
          el.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }, 300);
    }
  };

  return (
    <div className="min-h-screen bg-white text-black overflow-hidden mt-10">
      <section className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 min-h-[85vh] px-4 sm:px-6 lg:px-10 items-center gap-10">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ x: -40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="z-10 text-center md:text-left"
        >
          <p className="text-purple-500 uppercase tracking-[0.2em] sm:tracking-[0.3em] mb-3 sm:mb-4 text-xs sm:text-sm">
            Beyond the Scene
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black leading-tight md:leading-[0.9] mb-4 sm:mb-6">
            WE ARE <br /> BULLETPROOF
          </h1>

          <p className="text-gray-600 text-base sm:text-lg md:text-xl mb-6 sm:mb-8 max-w-md mx-auto md:mx-0">
            Official merch inspired by BTS. Made for ARMY. Made with purple love.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center md:justify-start">
            
            {/* Explore */}
            <button
              onClick={() => goTo("/", "#new")}
              className="px-6 sm:px-8 py-3 sm:py-4 bg-purple-600 text-white rounded-lg text-sm sm:text-base"
            >
              Explore Merch
            </button>

            {/* Watch Intro */}
            <button
              onClick={() => setOpenVideo(true)}
              className="px-6 sm:px-8 py-3 sm:py-4 border rounded-lg text-sm sm:text-base"
            >
              Watch Intro
            </button>

          </div>
        </motion.div>

        {/* RIGHT IMAGES */}
        <motion.div
          initial={{ x: 40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="relative h-[400px] sm:h-[500px] md:h-[600px] lg:h-[700px] flex items-center justify-center"
        >
          <div className="absolute w-[250px] sm:w-[350px] h-[250px] sm:h-[350px] bg-purple-300/40 blur-3xl rounded-full" />

          <div className="absolute text-[80px] sm:text-[120px] md:text-[180px] lg:text-[220px] font-black text-purple-200">
            BTS
          </div>

          <img
            src="https://i.pinimg.com/1200x/a7/f9/e7/a7f9e75519d3d64288105d8c3a321d18.jpg"
            className="absolute top-10 left-4 sm:left-10 w-32 sm:w-44 md:w-52 rounded-2xl shadow-xl rotate-[-8deg]"
            alt="hoodie"
          />

          <img
            src="https://images.unsplash.com/photo-1731921599934-35d030bc3360?q=80&w=687&auto=format&fit=crop"
            className="absolute top-16 right-4 sm:right-8 w-28 sm:w-40 md:w-48 rounded-2xl shadow-xl rotate-[8deg]"
            alt="shirt"
          />

          <img
            src="https://i.pinimg.com/736x/72/a8/9e/72a89e616ccf45e9de0a1868180b61d2.jpg"
            className="absolute bottom-10 right-6 sm:right-16 w-28 sm:w-36 md:w-44 rounded-2xl shadow-xl rotate-[10deg]"
            alt="cap"
          />

          <img
            src="https://i.pinimg.com/736x/6a/43/66/6a43664a5a192814ea91633157f0fe6b.jpg"
            className="absolute bottom-14 left-6 sm:left-20 w-28 sm:w-32 md:w-40 rounded-2xl shadow-xl rotate-[-6deg]"
            alt="merch"
          />
        </motion.div>
      </section>

      {/* 🎬 VIDEO MODAL */}
      {openVideo && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
          
          <div className="relative w-[90%] md:w-[700px]">
            <iframe
              width="100%"
              height="400"
              src="https://www.youtube.com/embed/aqW4xXUgmno"
              title="BTS Intro"
              allow="autoplay; encrypted-media"
              allowFullScreen
              className="rounded-xl"
            />
          </div>

          {/* Close */}
          <button
            onClick={() => setOpenVideo(false)}
            className="absolute top-5 right-5 text-white text-2xl"
          >
            ✖
          </button>
        </div>
      )}
    </div>
  );
}