import { useRef } from "react";

export default function Testimonials() {

  const sliderRef = useRef();

  const reviews = [
    {
      text: "Absolutely love the quality! Everything feels premium 💜",
      user: "ARMY",
      img: "https://i.pravatar.cc/100?img=1"
    },
    {
      text: "Feels made for true ARMY 💜 obsessed with this store!",
      user: "Jungkook Fan",
      img: "https://i.pravatar.cc/100?img=2"
    },
    {
      text: "Beautiful design and fast delivery! Will order again 🔥",
      user: "BTS Lover",
      img: "https://i.pravatar.cc/100?img=3"
    },
  ];

  const loopReviews = [...reviews, ...reviews];

  const pause = () => {
    sliderRef.current.style.animationPlayState = "paused";
  };

  const resume = () => {
    sliderRef.current.style.animationPlayState = "running";
  };

  return (
    <section className="relative py-20 overflow-hidden" id="testimonials">

      {/* BG */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-purple-50 to-purple-100" />

      {/* BTS BG TEXT */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <h1 className="text-[120px] sm:text-[200px] font-black text-purple-300 opacity-30">
          OT7
        </h1>
      </div>

      <div className="relative z-10">

        {/* HEADING */}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-5xl font-extrabold">
            What ARMY Says 💜
          </h2>
          <p className="text-purple-400 mt-3 text-sm tracking-widest">
            REAL LOVE FROM FANS WORLDWIDE
          </p>
        </div>

        {/* SLIDER */}
        <div className="overflow-hidden px-6 sm:px-10">

          <div
            ref={sliderRef}
            className="flex gap-8 w-max animate-marquee"

            // 💻 DESKTOP
            onMouseEnter={pause}
            onMouseLeave={resume}

            // 📱 MOBILE
            onTouchStart={pause}
            onTouchEnd={resume}
          >

            {loopReviews.map((review, index) => (
              <div
                key={index}
                className="group min-w-[260px] sm:min-w-[300px] md:min-w-[340px]
                bg-white/90 backdrop-blur-xl rounded-3xl p-5 sm:p-6
                border border-purple-100 shadow-md
                hover:shadow-xl hover:shadow-purple-300/40
                transition duration-300 relative"
              >

                {/* HOVER COLOR */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-20 bg-purple-200 rounded-3xl transition"></div>

                <div className="relative z-10">
                  <div className="text-purple-500 mb-2 sm:mb-3">★★★★★</div>

                  <p className="text-gray-700 text-xs sm:text-sm mb-4 sm:mb-5">
                    "{review.text}"
                  </p>

                  <div className="flex items-center gap-2 sm:gap-3">
                    <img
                      src={review.img}
                      className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-purple-300"
                    />
                    <span className="text-xs sm:text-sm text-purple-600 font-medium">
                      {review.user}
                    </span>
                  </div>
                </div>

              </div>
            ))}

          </div>

        </div>

      </div>

      {/* ANIMATION */}
      <style jsx>{`
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }

        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>

    </section>
  );
}