import { motion } from "framer-motion";

export default function Collection({ setCart, openCart, setSelectedProduct }) {

  const products = [
    {
      name: "BTS T-Shirt",
      price: 3999,
      img: "https://i.etsystatic.com/63725428/r/il/fb2394/8032463555/il_510x680.8032463555_leyz.jpg",
    },
    {
      name: "BTS Bag",
      price: 1999,
      img: "https://i.pinimg.com/736x/14/2e/cb/142ecbb1248b5ba9fb7f71683f3cebbb.jpg",
    },
    {
      name: "Arirang Cardholder",
      price: 999,
      img: "https://i.pinimg.com/1200x/b4/cf/9c/b4cf9cd071ccf10bb0b0efeec1f269b8.jpg",
    },
  ];

  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((p) => p.name === item.name);

      if (existing) {
        return prev.map((p) =>
          p.name === item.name ? { ...p, qty: p.qty + 1 } : p
        );
      }

      return [...prev, { ...item, qty: 1 }];
    });
  };

  const handleAdd = (item) => {
    addToCart(item);
    openCart(true);
  };

  const buyNow = (item) => {
    setSelectedProduct(item);

    setTimeout(() => {
      const el = document.getElementById("contact");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 150);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20 lg:py-28 relative overflow-hidden" id="new">

      {/* 💜 BACK TEXT */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 
        text-[80px] sm:text-[120px] md:text-[160px] lg:text-[180px] 
        font-black text-purple-300 opacity-70 tracking-widest 
        select-none pointer-events-none whitespace-nowrap">
        ARMY
      </div>

      {/* 🔥 HEADING */}
      <div className="mb-12 sm:mb-16 lg:mb-20 text-center relative z-10">
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-black tracking-tight">
          New Collection
        </h2>
        <p className="text-purple-400 mt-2 sm:mt-3 text-sm sm:text-base">
          Exclusive drops for true fans 💜
        </p>
      </div>

      {/* 🧱 GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 relative z-10">
        {products.map((item, index) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative bg-white rounded-3xl 
            shadow-md hover:shadow-2xl 
            transition duration-300 group"
          >

            {/* 🖼 IMAGE */}
            <div className="overflow-hidden rounded-t-3xl aspect-[4/5]">
              <img
                src={item.img}
                alt={item.name}
                className="w-full h-full object-cover 
                group-hover:scale-110 transition duration-500"
              />
            </div>

            {/* 📦 CONTENT */}
            <div className="p-4 sm:p-5">

              {/* ✅ NAME + PRICE SAME LINE */}
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-base sm:text-lg font-semibold">
                  {item.name}
                </h3>

                <p className="text-purple-600 font-bold text-sm sm:text-base">
                  ₹{item.price}
                </p>
              </div>

              {/* 🔥 NEW BUTTON STYLE */}
              <div className="flex gap-2 sm:gap-3">

                <button
                  onClick={() => handleAdd(item)}
                  className="flex-1 py-2 text-sm 
                  border border-purple-300 text-purple-600 
                  rounded-lg hover:bg-purple-50 
                  active:scale-95 transition"
                >
                  Add to Cart
                </button>

                <button
                  onClick={() => buyNow(item)}
                  className="flex-1 py-2 text-sm 
                  bg-purple-600 text-white 
                  rounded-lg hover:bg-purple-700 
                  active:scale-95 transition"
                >
                  Buy Now
                </button>

              </div>

            </div>

          </motion.div>
        ))}
      </div>
    </section>
  );
}