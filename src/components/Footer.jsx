export default function Footer() {
  return (
    <footer className="relative bg-white mt-20 overflow-hidden" id="footer">
      {/* 💜 SOFT LIGHT BG */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-purple-50/40 to-white" />

      {/* 💜 BIG FADED TEXT */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <h1
          className="
          text-[50px] sm:text-[80px] md:text-[120px] lg:text-[160px]
          font-black text-purple-300 opacity-20 tracking-widest
          text-center leading-none select-none
        "
        >
          BTS FOREVER
        </h1>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-16 text-center">
        {/* 💜 TEXT */}
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3">
          Inspired by BTS 💜
        </h2>

        <p className="text-gray-600 text-sm sm:text-base max-w-lg mx-auto mb-8 leading-relaxed">
          Made for ARMY who live the music, the message, and the magic. More
          than merch — it's a feeling that connects us all.
        </p>

        {/* 📞 CONTACT */}
        <div className="space-y-1 sm:space-y-2 text-gray-700 text-sm sm:text-base">
          <p className="hover:text-purple-600 transition cursor-pointer">
            📧 yourmail@gmail.com
          </p>
          <p className="hover:text-purple-600 transition cursor-pointer">
            📱 +91 XXXXX XXXXX
          </p>
        </div>

        {/* 💜 SOCIAL ICONS */}
        <div className="flex justify-center gap-5 mt-6">
          {/* Instagram */}
          <a
            href="#"
            className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-300 text-gray-600 transition hover:text-pink-500"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                d="M7 2C4.243 2 2 4.243 2 7v10c0 2.757 2.243 5 5 5h10c2.757 
                    0 5-2.243 5-5V7c0-2.757-2.243-5-5-5H7zm5 5a5 5 0 110 
                    10 5 5 0 010-10zm6.5-.75a1.25 1.25 0 11-2.5 
                    0 1.25 1.25 0 012.5 0z"
              />
            </svg>
          </a>

          {/* Twitter */}
          <a
            href="#"
            className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-300 text-gray-600 transition hover:text-sky-500"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                d="M22 5.92c-.77.35-1.6.58-2.46.69a4.26 4.26 
                    0 001.88-2.35 8.5 8.5 0 01-2.7 1.03 4.24 
                    4.24 0 00-7.22 3.87 12.02 12.02 0 
                    01-8.73-4.43 4.23 4.23 0 001.31 
                    5.66 4.2 4.2 0 01-1.92-.53v.05a4.25 
                    4.25 0 003.4 4.16c-.46.13-.95.2-1.45.2-.35 
                    0-.7-.03-1.03-.1a4.26 4.26 0 003.97 
                    2.95A8.5 8.5 0 012 19.54 12.01 12.01 
                    0 008.29 21c7.55 0 11.68-6.26 
                    11.68-11.68 0-.18 0-.35-.01-.53A8.3 
                    8.3 0 0022 5.92z"
              />
            </svg>
          </a>

          {/* YouTube */}
          <a
            href="#"
            className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-300 text-gray-600 transition hover:text-red-500"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                d="M23.5 6.2a3 3 0 00-2.1-2.1C19.7 
                    3.5 12 3.5 12 3.5s-7.7 0-9.4.6A3 
                    3 0 00.5 6.2 31.7 31.7 0 000 
                    12a31.7 31.7 0 00.5 5.8 3 3 0 
                    002.1 2.1c1.7.6 9.4.6 
                    9.4.6s7.7 0 9.4-.6a3 
                    3 0 002.1-2.1A31.7 31.7 
                    0 0024 12a31.7 31.7 0 
                    00-.5-5.8zM9.8 15.5v-7l6.2 
                    3.5-6.2 3.5z"
              />
            </svg>
          </a>
        </div>

        {/* LINE */}
        <div className="w-full h-[1px] bg-gray-200 my-8"></div>

        {/* COPYRIGHT */}
        <p className="text-xs sm:text-sm text-gray-500">
          © {new Date().getFullYear()} Bangtan's World. Made with 💜 for ARMY.
        </p>
      </div>
    </footer>
  );
}
