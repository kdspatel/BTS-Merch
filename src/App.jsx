import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Collection from "./components/Collection";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import CartSidebar from "./components/CartSidebar";
import Footer from "./components/Footer";
import IntroScreen from "./components/IntroScreen";
import AllCollection from "./components/AllCollection";
import BackToTop from "./components/BackToTop";

export default function App() {
  const [cart, setCart] = useState([]);
  const [openCart, setOpenCart] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const smoothScrollTo = (targetY) => {
      let startY = window.scrollY;
      let startTime = null;
      const duration = 900;

      const easeInOut = (t) =>
        t < 0.5
          ? 2 * t * t
          : 1 - Math.pow(-2 * t + 2, 2) / 2;

      const animate = (time) => {
        if (!startTime) startTime = time;
        const progress = time - startTime;
        const percent = Math.min(progress / duration, 1);

        const newY =
          startY + (targetY - startY) * easeInOut(percent);

        window.scrollTo(0, newY);

        if (percent < 1) requestAnimationFrame(animate);
      };

      requestAnimationFrame(animate);
    };

    const handleClick = (e) => {
      const target = e.target.closest("a[href^='#']");
      if (!target) return;

      const id = target.getAttribute("href");
      const el = document.querySelector(id);

      if (el) {
        e.preventDefault();
        const y = el.offsetTop - 70;
        smoothScrollTo(y);
      }
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return (
    <BrowserRouter>
      {showIntro ? (
        <IntroScreen onFinish={() => setShowIntro(false)} />
      ) : (
        <Routes>

          {/* HOME */}
          <Route
            path="/"
            element={
              <>
                <Navbar cart={cart} openCart={setOpenCart} />
                <Hero />
                <About />

                <Collection
                  setCart={setCart}
                  openCart={setOpenCart}
                  setSelectedProduct={setSelectedProduct}
                />

                <Testimonials />

                <Contact
                  selectedProduct={selectedProduct}
                  setSelectedProduct={setSelectedProduct}
                  cart={cart}
                  setCart={setCart}
                />

                <CartSidebar
                  cart={cart}
                  setCart={setCart}
                  openCart={openCart}
                  setOpenCart={setOpenCart}
                />

                <Footer />
              </>
            }
          />

          {/* ✅ FIXED COLLECTION PAGE */}
          <Route
            path="/collections"
            element={
              <>
                <Navbar cart={cart} openCart={setOpenCart} />

                {/* 🔥 FIX HERE */}
                <AllCollection
                  setCart={setCart}
                  openCart={setOpenCart}
                />

                <CartSidebar
                  cart={cart}
                  setCart={setCart}
                  openCart={openCart}
                  setOpenCart={setOpenCart}
                />

                <Footer />
              </>
            }
          />

        </Routes>
      )}

      <BackToTop />
    </BrowserRouter>
  );
}