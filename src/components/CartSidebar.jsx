import { useNavigate } from "react-router-dom";

export default function CartSidebar({ cart, setCart, openCart, setOpenCart }) {

  const navigate = useNavigate();

  // ❌ REMOVE ITEM
  const removeItem = (index) => {
    const updatedCart = [...cart];
    updatedCart.splice(index, 1);
    setCart(updatedCart);
  };

  // 💰 TOTAL
  const total = cart.reduce((sum, item) => {
    return sum + item.price * (item.qty || 1);
  }, 0);

  // 🚀 PLACE ORDER FIX
  const handlePlaceOrder = () => {

    // 👉 first go to home
    navigate("/");

    // 👉 wait for page load then scroll
    setTimeout(() => {
      const el = document.getElementById("contact");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }, 500);

    // 👉 close cart
    setOpenCart(false);
  };

  return (
    <>
      {/* BACKDROP */}
      {openCart && (
        <div
          onClick={() => setOpenCart(false)}
          className="fixed inset-0 bg-black/40 z-40"
        />
      )}

      {/* SIDEBAR */}
      <div
        className={`fixed top-0 right-0 h-full 
        w-full sm:w-[400px] md:w-[420px] lg:w-[450px]
        bg-white shadow-xl z-50 
        transform transition-transform duration-300
        ${openCart ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex flex-col h-full">

          {/* HEADER */}
          <div className="flex justify-between items-center p-4 sm:p-5 border-b">
            <h2 className="text-lg sm:text-xl font-bold">Your Cart</h2>
            <button onClick={() => setOpenCart(false)}>✖</button>
          </div>

          {/* ITEMS */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
            {cart.length === 0 ? (
              <p className="text-center text-gray-500 mt-10">No items in cart</p>
            ) : (
              cart.map((item, i) => (
                <div
                  key={i}
                  className="flex justify-between items-center border-b pb-3 text-sm sm:text-base"
                >
                  <p className="truncate max-w-[150px] sm:max-w-none">
                    {item.name}
                  </p>

                  <div className="flex items-center gap-2 sm:gap-3">
                    <span>₹{item.price}</span>

                    <button
                      onClick={() => removeItem(i)}
                      className="text-red-500 text-sm"
                    >
                      🗑
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* FOOTER */}
          <div className="p-4 sm:p-5 border-t">
            <div className="flex justify-between font-bold text-sm sm:text-base">
              <span>Total</span>
              <span>₹{total}</span>
            </div>

            <button
              onClick={handlePlaceOrder}
              className="w-full py-3 bg-purple-600 text-white rounded-full mt-3 text-sm sm:text-base"
            >
              Place Order 🚀
            </button>
          </div>

        </div>
      </div>
    </>
  );
}