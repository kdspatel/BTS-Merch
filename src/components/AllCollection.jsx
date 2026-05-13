import { useState } from "react";
import { useNavigate } from "react-router-dom";

const filters = ["All", "Merch", "Album", "Gift"];

export default function AllCollection({ setCart, openCart }) {
  const [active, setActive] = useState("All");
  const navigate = useNavigate();

  const products = [
    {
      id: 1,
      name: "BTS Hoodie",
      category: "Merch",
      price: 3999,
      img: "https://i.etsystatic.com/63725428/r/il/fb2394/8032463555/il_510x680.8032463555_leyz.jpg",
    },
    {
      id: 2,
      name: "BTS Bag",
      category: "Merch",
      price: 1999,
      img: "https://i.pinimg.com/736x/14/2e/cb/142ecbb1248b5ba9fb7f71683f3cebbb.jpg",
    },
    {
      id: 3,
      name: "BTS Butter Album",
      category: "Album",
      price: 2499,
      img: "https://i.pinimg.com/736x/ec/ba/40/ecba405e48fba8256be9627638a11e89.jpg",
    },
    {
      id: 4,
      name: "Gift Hamper",
      category: "Gift",
      price: 2999,
      img: "https://i.pinimg.com/1200x/51/52/a5/5152a5394d4efad86c8567a6d4d40cfd.jpg",
    },
  ];

  const filtered =
    active === "All"
      ? products
      : products.filter((p) => p.category === active);

  const handleAdd = (item) => {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === item.id);

      if (existing) {
        return prev.map((p) =>
          p.id === item.id ? { ...p, qty: (p.qty || 1) + 1 } : p
        );
      }

      return [...prev, { ...item, qty: 1 }];
    });

    openCart(true);
  };

  const handleBuy = (item) => {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === item.id);

      if (existing) {
        return prev.map((p) =>
          p.id === item.id ? { ...p, qty: (p.qty || 1) + 1 } : p
        );
      }

      return [...prev, { ...item, qty: 1 }];
    });

    navigate("/");

    setTimeout(() => {
      const el = document.getElementById("contact");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 500);
  };

  return (
    <div className="min-h-screen bg-white px-3 md:px-6 py-10">

      <h1 className="text-2xl md:text-4xl text-center font-light tracking-widest mb-8">
        ALL COLLECTIONS 💜
      </h1>

      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {filters.map((item) => (
          <button
            key={item}
            onClick={() => setActive(item)}
            className={`px-4 py-2 text-sm rounded-full border transition
              ${
                active === item
                  ? "bg-purple-600 text-white border-purple-600"
                  : "border-gray-300 text-gray-600 hover:text-purple-500"
              }`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow-md hover:shadow-lg transition overflow-hidden flex flex-col"
          >

            <div className="w-full h-80 overflow-hidden">
              <img
                src={item.img}
                alt={item.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-3 flex flex-col flex-grow justify-between">

              <div className="flex justify-between items-center">
                <h2 className="text-sm font-medium">
                  {item.name}
                </h2>

                <p className="text-purple-600 text-sm font-semibold">
                  ₹{item.price}
                </p>
              </div>

              <div className="flex gap-2 mt-4">

                <button
                  onClick={() => handleAdd(item)}
                  className="flex-1 py-1.5 text-xs rounded-lg border border-purple-300 text-purple-600 hover:bg-purple-50 transition active:scale-95"
                >
                  Add to Cart
                </button>

                <button
                  onClick={() => handleBuy(item)}
                  className="flex-1 py-1.5 text-xs rounded-lg bg-purple-600 text-white hover:bg-purple-700 transition active:scale-95"
                >
                  Buy Now
                </button>

              </div>

            </div>

          </div>
        ))}
      </div>
    </div>
  );
}