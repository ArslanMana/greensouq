"use client";
import { useState, useRef, forwardRef } from "react";
import Link from "next/link";
function HeaderSearch() {
  const [show, setShow] = useState(false);
  const ref = useRef();
  return (
    <>
      <div className={`flex-1 w-full z-5 search-sm ${show && "search-show"}`}>
        <div className="flex   h-12 relative items-stretch ">
          <CustomSelectPeer />
          <HeaderSearchDropDown setShow={setShow} ref={ref} />
          <button className="shrink-0  hidden md:block rounded-r bg-black  py-2.5 px-4">
            <span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 23 24"
              >
                <path
                  d="M21 21L15.5 15.5"
                  stroke="#ffffff"
                  strokeWidth="2"
                  strokeLinecap="round"
                ></path>
                <circle
                  cx="10"
                  cy="9"
                  r="8"
                  stroke="#ffffff"
                  strokeWidth="2"
                ></circle>
              </svg>
            </span>
          </button>
        </div>
      </div>
      <>
        <span
          onClick={() => {
            setShow(true);
            ref.current.focus();
          }}
          className="absolute cursor-pointer left-10 top-1/2 -translate-y-1/2 md:hidden"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 23 24"
          >
            <path
              d="M21 21L15.5 15.5"
              stroke="#000"
              strokeWidth="2"
              strokeLinecap="round"
            ></path>
            <circle cx="10" cy="9" r="8" stroke="#000" strokeWidth="2"></circle>
          </svg>
        </span>
      </>
    </>
  );
}

const HeaderSearchDropDown = forwardRef(function HeaderSearchDropDown(
  { show, setShow },
  ref
) {
  const [height, setHeight] = useState(0);

  const menuItems = [
    "Green Services",
    "Plant Bundles",
    "Indoor Plants",
    "Outdoor Plants",
    "Pots & Planters",
    "Fertilizer & Pesticides",
    "Seeds",
    "Hydroponics",
    "Garden Accessories",
    "Soil & Hardscape",
    "Fertilizers & Pesticides",
    "Plant Talk",
    "Cactus Garden",
    "Scented Garden",
    "Tropical Garden",
    "UAE Native Plants",
    "Zen Garden",
    "Feng Shui Outdoor Plants",
    "Flower Garden",
    "Deck and Doorstep Plants",
    "Hedging Plants",
  ];

  return (
    <>
      {/* Search Input */}
      <div className="relative flex-1">
        <input
          ref={ref}
          placeholder="What are you looking for"
          className="flex-1 text-[#4d4d4d] h-full w-full bg-white placeholder-gray-400 px-3 pr-16 outline-none border border-gray-300 focus:border-black"
          type="text"
          onFocus={() => setHeight(1)}
          onBlur={() => setTimeout(() => setHeight(0), 150)} // hide after focus lost
        />

        {/* Cancel Button */}
        <button
          type="button"
          onClick={() => setShow(false)}
          className="absolute right-4 md:hidden top-1/2 -translate-y-1/2 text-blue-500  font-medium transition"
        >
          Cancel
        </button>
      </div>

      {/* Dropdown */}
      <div
        className={`absolute left-0 top-full w-full bg-white border border-gray-200 rounded-b shadow-md overflow-auto transition-all duration-300 ${
          height
            ? "max-h-[calc(100vh-100px)] opacity-100 visible"
            : "max-h-0 opacity-0 invisible"
        }`}
      >
        <div className="flex flex-col">
          <p className="py-2 px-4 mt-2 text-lg font-bold">Secondary Menu</p>
          {menuItems.map((item, index) => (
            <Link
              key={index}
              href={`/category/${item.toLowerCase().replace(/\s+/g, "-")}`}
              className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              onClick={() => setHeight(0)}
            >
              {item}
            </Link>
          ))}
        </div>
      </div>
      {height ? (
        <div
          className="static w-0 md:fixed md:w-full h-full left-0 top-0 bg-black/20  -z-1  transition-opacity duration-300"
          onClick={() => setHeight(false)}
        ></div>
      ) : null}
    </>
  );
});

export default HeaderSearch;

function CustomSelectPeer() {
  const options = [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    { label: "About", href: "/about" },
  ];
  const [state, setState] = useState(false);
  return (
    <div className="relative inline-block ">
      {/* Button = Peer */}
      <button
        onClick={() => setState((prev) => !prev)}
        onBlur={() => setState(false)}
        className="bg-[#E6E6E6] hidden md:flex rounded-l w-36 h-full items-center justify-between px-3 py-2 border border-gray-300 text-gray-800    focus:outline-none focus:ring-2 focus:ring-blue-400"
      >
        <span>All Categories</span>
        <svg
          className={`w-4 h-4 transition-all duration-200 ${
            state ? "rotate-180" : ""
          }`}
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {/* Dropdown appears when button is focused */}

      <div
        className={`absolute left-0 w-36 z-10 pt-1
              
             transition duration-200 ${
               state
                 ? "opacity-100 translate-y-0 visible scale-100"
                 : "opacity-0 invisible translate-y-2 scale-95"
             }`}
      >
        <div className="bg-white border border-gray-200  shadow">
          {options.map((opt) => (
            <Link
              key={opt.href}
              href={opt.href}
              className="block px-3 py-2 text-sm hover:bg-gray-100"
            >
              {opt.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
