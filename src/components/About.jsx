import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      className="bg-white py-16 sm:py-20 lg:py-24 px-4 sm:px-6 relative overflow-hidden"
      id="about"
    >
      {/* 🔥 BIG BACK TEXT (Responsive) */}
      <h1 className="absolute top-10 left-4 sm:left-10 text-[60px] sm:text-[100px] lg:text-[140px] font-black text-black/10 leading-none select-none">
        BTS MERCH
      </h1>

      <h1 className="absolute top-28 sm:top-40 left-6 sm:left-20 text-[60px] sm:text-[100px] lg:text-[140px] font-black text-black/10 leading-none select-none">
        COLLECTION
      </h1>

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto relative z-10 flex flex-col lg:flex-row items-center gap-10 lg:gap-6">

        {/* LEFT SMALL IMAGE */}
        <motion.img
          src="https://i.pinimg.com/736x/35/c0/d8/35c0d8a0ca5f04d76ffc4d866c1eda14.jpg"
          initial={{ x: -80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="w-40 sm:w-52 lg:w-64 rounded-2xl shadow-2xl -rotate-6"
        />

        {/* CENTER BIG IMAGE */}
        <motion.img
          src="https://i.pinimg.com/1200x/f4/86/16/f48616c7da7099f2255d1d587a9c76d4.jpg"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="w-[260px] sm:w-[340px] md:w-[420px] lg:w-[450px] object-cover rounded-3xl shadow-2xl z-20"
        />

        {/* TEXT */}
        <div className="max-w-md text-center lg:text-left px-2">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">
            WEAR YOUR ARMY PRIDE
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-6 sm:leading-7">
            Discover exclusive BTS merch designed for true fans. Premium
            quality, iconic style, and a connection that goes beyond music.
          </p>
        </div>

        {/* RIGHT SMALL IMAGE */}
        <motion.img
          src="https://i.pinimg.com/736x/ff/c7/a0/ffc7a01483de7ea5620d7a3370adeccf.jpg"
          initial={{ x: 80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="w-32 sm:w-40 rounded-2xl shadow-xl rotate-6"
        />
      </div>
    </section>
  );
}