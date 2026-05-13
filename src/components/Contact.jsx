import { useState, useEffect, useRef } from "react";

export default function Contact({ selectedProduct, setSelectedProduct, cart, setCart }) {

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    price: 0,
    qty: 0,
    message: "",
  });

  const [buyQty, setBuyQty] = useState(1);
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    if (cart.length > 0) {
      const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
      const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);

      setForm((prev) => ({ ...prev, price: total, qty: totalQty }));
    } 
    else if (selectedProduct) {
      setForm((prev) => ({
        ...prev,
        price: selectedProduct.price * buyQty,
        qty: buyQty,
      }));
    } 
    else {
      setForm((prev) => ({ ...prev, price: 0, qty: 0 }));
    }
  }, [cart, selectedProduct, buyQty]);

  const removeItem = (name) => {
    setCart((prev) => prev.filter((item) => item.name !== name));
  };

  const increaseQty = (name) => {
    setCart((prev) =>
      prev.map((item) =>
        item.name === name ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  const decreaseQty = (name) => {
    setCart((prev) =>
      prev.map((item) =>
        item.name === name && item.qty > 1
          ? { ...item, qty: item.qty - 1 }
          : item
      )
    );
  };

  const clearBuyProduct = () => {
    setSelectedProduct(null);
    setBuyQty(1);
  };

  const increaseBuy = () => setBuyQty((prev) => prev + 1);
  const decreaseBuy = () => buyQty > 1 && setBuyQty((prev) => prev - 1);

  const handleSubmit = () => {
    const items =
      cart.length > 0
        ? cart.map((i) => `${i.name} x${i.qty}`).join(", ")
        : selectedProduct
        ? `${selectedProduct.name} x${buyQty}`
        : "";

    const text = `New Order 💜
Name: ${form.name}
Phone: ${form.phone}
Products: ${items}
Total: ₹${form.price}
Address: ${form.message}`;

    window.open(
      `https://wa.me/91XXXXXXXXXX?text=${encodeURIComponent(text)}`,
      "_blank"
    );

    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 3000);
  };

  return (
    <section
      id="contact"
      className="min-h-screen flex items-center justify-center 
      bg-gradient-to-br from-purple-50 via-white to-purple-100
      px-4 sm:px-6 lg:px-10 py-12 sm:py-16 lg:py-20 relative overflow-hidden"
    >

      {/* 💜 BIG BG TEXT */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <h1 className="
          text-[60px] sm:text-[100px] md:text-[160px] lg:text-[220px]
          font-black text-purple-300 opacity-20
          tracking-widest text-center leading-none select-none
        ">
          BANGTAN'S <br /> WORLD
        </h1>
      </div>

      {/* 🎉 POPUP */}
      {showPopup && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 
        bg-purple-600 text-white px-6 py-3 rounded-full 
        shadow-xl animate-bounce z-50">
          Order Placed Successfully 🎉
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10 max-w-6xl w-full relative z-10">

        {/* FORM */}
        <div className="p-6 sm:p-8 lg:p-10 
        bg-white/90 backdrop-blur-lg
        rounded-3xl shadow-lg hover:shadow-2xl 
        transition duration-300">

          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Place Order 💜
          </h2>

          <div className="space-y-4">

            {["Name", "Phone", "Email"].map((field) => (
              <input
                key={field}
                placeholder={field}
                onChange={(e) =>
                  setForm({ ...form, [field.toLowerCase()]: e.target.value })
                }
                className="w-full p-3 border border-gray-200 rounded-xl
                focus:ring-2 focus:ring-purple-400 
                focus:border-purple-400
                focus:outline-none transition"
              />
            ))}

            {/* CART */}
            <div className="bg-gray-100 p-4 rounded-xl space-y-3">

              {cart.length > 0 ? (
                cart.map((item) => (
                  <div key={item.name}
                    className="flex justify-between items-center bg-white p-3 rounded-lg shadow-sm">

                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-gray-500">₹{item.price}</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button onClick={() => decreaseQty(item.name)} className="px-2 bg-gray-200 rounded">-</button>
                      <span>{item.qty}</span>
                      <button onClick={() => increaseQty(item.name)} className="px-2 bg-gray-200 rounded">+</button>
                      <button onClick={() => removeItem(item.name)} className="text-red-500">❌</button>
                    </div>
                  </div>
                ))
              ) : selectedProduct ? (
                <div className="flex justify-between items-center bg-white p-3 rounded-lg shadow-sm">
                  <div>
                    <p className="font-medium">{selectedProduct.name}</p>
                    <p className="text-sm text-gray-500">₹{selectedProduct.price}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button onClick={decreaseBuy} className="px-2 bg-gray-200 rounded">-</button>
                    <span>{buyQty}</span>
                    <button onClick={increaseBuy} className="px-2 bg-gray-200 rounded">+</button>
                    <button onClick={clearBuyProduct} className="text-red-500">❌</button>
                  </div>
                </div>
              ) : (
                <p className="text-gray-500 text-sm">No product selected</p>
              )}

            </div>

            <p className="text-lg font-semibold text-purple-600">
              Total: ₹{form.price}
            </p>

            <textarea
              placeholder="Address"
              onChange={(e)=>setForm({...form,message:e.target.value})}
              className="w-full p-3 border border-gray-200 rounded-xl
              focus:ring-2 focus:ring-purple-400"
            />

            <button
              onClick={handleSubmit}
              className="w-full py-3 rounded-xl text-white font-medium
              bg-gradient-to-r from-purple-500 to-purple-700
              hover:scale-[1.02] active:scale-95
              hover:shadow-xl hover:shadow-purple-400/40
              transition duration-300"
            >
              Confirm Order 🚀
            </button>

          </div>
        </div>

        {/* IMAGE */}
        <div className="flex justify-center items-center">
          <div className="w-full max-w-[500px] lg:max-w-[600px]">
            <img
              src="/whale.png"
              className="w-full h-auto object-contain 
              drop-shadow-2xl
              animate-[float_5s_ease-in-out_infinite]"
            />
          </div>
        </div>

      </div>

      {/* FLOAT ANIMATION */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
      `}</style>

    </section>
  );
}