import { motion } from "framer-motion";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar({ cart, openCart }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [collectionOpen, setCollectionOpen] = useState(false);
  const navigate = useNavigate();

  const goTo = (path, id = null) => {
    navigate(path);
    setMenuOpen(false);
    setCollectionOpen(false);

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

  const scrollToContact = () => {
    goTo("/", "#footer");
  };

  return (
    <>
      <motion.nav
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="flex items-center justify-between px-4 sm:px-6 lg:px-10 py-4 sm:py-6 max-w-7xl mx-auto relative"
      >
        {/* LOGO */}
        <div
          onClick={() => goTo("/")}
          className="text-2xl sm:text-3xl font-bold tracking-widest cursor-pointer"
        >
          BANG7TAN
        </div>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex gap-8 text-sm uppercase tracking-[0.2em] items-center">
          <p onClick={() => goTo("/")} className="cursor-pointer">
            Home
          </p>

          <p onClick={() => goTo("/", "#about")} className="cursor-pointer">
            About
          </p>

          {/* DROPDOWN */}
          <div className="relative group">
            <div className="flex items-center gap-2 cursor-pointer group">
              <span>Collection</span>
              <span className="w-2 h-2 border-r border-b border-gray-500 rotate-45 mt-[-3px] transition-all duration-300 group-hover:rotate-[225deg] ml-1"></span>
            </div>

            <div className="absolute top-[calc(100%+10px)] left-0 bg-white shadow-xl rounded-xl py-3 w-48 border border-purple-100 z-50 opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-300">
              
              <p
                onClick={() => goTo("/", "#new")}
                className="block px-4 py-2 hover:bg-purple-50 cursor-pointer"
              >
                New Collection
              </p>

              <p
                onClick={() => goTo("/collections")}
                className="block px-4 py-2 hover:bg-purple-50 cursor-pointer"
              >
                All Collection
              </p>
            </div>
          </div>

          <p
            onClick={() => goTo("/", "#testimonials")}
            className="cursor-pointer"
          >
            Testimonials
          </p>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            onClick={() => openCart(true)}
            className="relative text-xl cursor-pointer"
          >
            🛒
            <span className="absolute -top-2 -right-2 bg-purple-600 text-white text-xs px-1.5 rounded-full">
              {cart.length}
            </span>
          </button>

          <button
            onClick={scrollToContact}
            className="hidden sm:block px-6 py-2 sm:px-8 sm:py-3 rounded-full border border-purple-400 text-purple-700 hover:bg-purple-500 hover:text-white duration-300 cursor-pointer"
          >
            Contact Us
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-2xl cursor-pointer"
          >
            ☰
          </button>
        </div>
      </motion.nav>

      {/* MOBILE MENU */}
      <div
        className={`fixed top-0 left-0 w-full h-full bg-white z-50 transform transition-transform duration-300 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-5 border-b">
          <h2 className="text-xl font-bold">Menu</h2>
          <button onClick={() => setMenuOpen(false)} className="cursor-pointer">
            ✖
          </button>
        </div>

        <div className="flex flex-col gap-6 p-6 text-lg uppercase tracking-wider">
          <p onClick={() => goTo("/")} className="cursor-pointer">
            Home
          </p>

          <p onClick={() => goTo("/", "#about")} className="cursor-pointer">
            About
          </p>

          {/* COLLECTION */}
          <div>
            <div
              onClick={() => setCollectionOpen(!collectionOpen)}
              className="flex items-center justify-between cursor-pointer"
            >
              <span>Collection</span>

              <span
                className={`w-3 h-3 border-r-2 border-b-2 border-gray-500 transform transition-all duration-300 ${
                  collectionOpen ? "rotate-[-135deg]" : "rotate-[45deg]"
                }`}
              ></span>
            </div>

            {collectionOpen && (
              <div className="mt-4 ml-2 flex flex-col gap-3 text-base normal-case">
                <p onClick={() => goTo("/", "#new")} className="cursor-pointer">
                  New Collection
                </p>
                <p
                  onClick={() => goTo("/collections")}
                  className="cursor-pointer"
                >
                  All Collection
                </p>
              </div>
            )}
          </div>

          <p
            onClick={() => goTo("/", "#testimonials")}
            className="cursor-pointer"
          >
            Testimonials
          </p>

          <button
            onClick={scrollToContact}
            className="mt-6 px-6 py-3 rounded-full bg-purple-600 text-white cursor-pointer"
          >
            Contact Us
          </button>
        </div>
      </div>
    </>
  );
}