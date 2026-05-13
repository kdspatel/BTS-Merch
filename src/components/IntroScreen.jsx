import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const words = [
  "ARMY 💜",
  "Borahae 💜",
  "BTS Forever 💜",
  "ApoBangpo 💜",
  "We Purple You 💜",
  "BTS World 💜",
  "Saranghae BTS 💜",
];

export default function IntroScreen({ onFinish }) {
  const [exit, setExit] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setExit(true), 4200);
    const t2 = setTimeout(() => onFinish(), 5200);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <motion.div
      animate={{ opacity: exit ? 0 : 1 }}
      transition={{ duration: 1 }}
      className="h-screen w-full bg-white flex items-center justify-center relative overflow-hidden"
    >
      {/* 🌌 BACKGROUND LOGO */}
      <motion.img
        src="/icon.png" // <-- put your logo in public folder
        alt="BTS Logo"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.08, scale: 1 }}
        transition={{ duration: 2 }}
        className="absolute w-[300px] md:w-[500px] lg:w-[600px] object-contain z-0"
      />

      {/* 💜 GLOW BEHIND LOGO */}
      <div className="absolute w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-purple-200 rounded-full blur-3xl opacity-30 z-0" />

      {/* 💜 FLOATING WORDS LEFT */}
      {words.map((word, i) => (
        <motion.div
          key={"left-" + i}
          className="absolute text-purple-400 text-xs md:text-sm tracking-wide"
          initial={{ y: 400, x: -100, opacity: 0 }}
          animate={{ y: -400, x: 0, opacity: [0, 0.6, 0] }}
          transition={{
            duration: 7,
            repeat: Infinity,
            delay: i * 0.5,
          }}
          style={{ left: "4%" }}
        >
          {word}
        </motion.div>
      ))}

      {/* 💜 FLOATING WORDS RIGHT */}
      {words.map((word, i) => (
        <motion.div
          key={"right-" + i}
          className="absolute text-purple-400 text-xs md:text-sm tracking-wide"
          initial={{ y: 450, x: 100, opacity: 0 }}
          animate={{ y: -400, x: 0, opacity: [0, 0.6, 0] }}
          transition={{
            duration: 7,
            repeat: Infinity,
            delay: i * 0.5 + 1,
          }}
          style={{ right: "4%" }}
        >
          {word}
        </motion.div>
      ))}

      {/* 💎 CENTER CONTENT */}
      <div className="text-center z-10 px-4">
        {/* 🔥 TITLE */}
        <motion.h1
          initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1 }}
          className="text-3xl sm:text-5xl md:text-7xl font-light tracking-[0.3em] text-gray-900 uppercase"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          BTS MERCH
        </motion.h1>

        {/* 💜 UNDERLINE */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "120px" }}
          transition={{ duration: 1, delay: 0.6 }}
          className="h-[2px] bg-purple-400 mx-auto mt-5"
        />

        {/* ✨ SUBTEXT */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ delay: 1.2 }}
          className="mt-5 text-gray-600 tracking-widest text-xs md:text-sm"
        >
          Welcome to the ARMY Universe 💜
        </motion.p>
      </div>

      {/* ⏳ LOADER */}
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: "100%" }}
        transition={{ duration: 4 }}
        className="absolute bottom-0 left-0 h-[2px] bg-purple-400"
      />
    </motion.div>
  );
}