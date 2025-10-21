"use client";
import React, { useState, useRef, useLayoutEffect } from "react";
import Link from "next/link";
const menus = [
  {
    title: "Indoor Plants",
    items: [
      "Office Plants",
      "Office Table Plants",
      "Bedroom Plants",
      "Bathroom Plants",
      "Living Room Plants",
      "Kitchen Plants",
      "Indoor Flowering Plants",
      "Featured Plants",
      "Indoor Evergreen Plants",
      "Indoor Palms",
      "Indoor Succulents & Cactus",
      "Indoor Air Plants",
      "Hanging Plants",
    ],
  },
  {
    title: "Outdoor Plants",
    items: [
      "Cactus Garden",
      "Tropical Garden",
      "Zen Garden",
      "Flower Garden",
      "Hedging Plants",
    ],
  },
  {
    title: "Garden Accessories",
    items: [
      "Pots & Planters",
      "Fertilizer",
      "Seeds",
      "Tools",
      "Soil & Hardscape",
    ],
  },
  {
    title: "Hydroponics",
    items: ["Nutrient Solutions", "Kits", "Lights", "Grow Media"],
  },
];
const simpleLinks = ["Hydroponics", "Garden Services", "Plant Talk"];

export default function DropdownsNav({ showed }) {
  const [show, setShow] = useState(false);
  const [height, setHeight] = useState(0);
  const [h, setH] = useState(false);
  const ref = useRef();
  useLayoutEffect(() => {
    let timeoutId;

    if (!showed) {
      setHeight(0);
      setH(false);
    } else {
      setHeight(ref.current.scrollHeight);
      timeoutId = setTimeout(() => {
        setH(true);
      }, 400);
    }

    // ✅ Cleanup: clear timeout when effect re-runs or component unmounts
    return () => clearTimeout(timeoutId);
  }, [showed]);

  return (
    <nav
      style={{ height: height + "px" }}
      className={`${
        h == false ? "overflow-hidden" : ""
      } bg-c-green transition-[height] hidden lg:block duration-500 `}
      onMouseLeave={() => setShow(false)}
    >
      <div ref={ref} className="flex flex-wrap gap-2">
        {menus.map((menu, index) => (
          <DropdownMenu
            setShow={setShow}
            key={index}
            title={menu.title}
            items={menu.items}
          />
        ))}
        {simpleLinks.map((link, index) => (
          <Link
            key={index}
            href="#"
            onMouseEnter={() => setShow(false)}
            className="flex text-[#000] items-center gap-0.5 py-1 px-2 transition
             border-3 border-transparent focus:border-black/50"
          >
            {link}
          </Link>
        ))}
        <div
          className={`fixed inset-0 top-30 bg-black/20 
    transition-opacity duration-500 z-10
    ${
      show ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
    }`}
          onMouseEnter={() => setShow(false)}
        ></div>
      </div>
    </nav>
  );
}

function DropdownMenu({ title, items, setShow }) {
  return (
    <div onMouseEnter={() => setShow(true)} className="relative group">
      {/* Button */}
      <button
        className="flex text-[#000] items-center gap-0.5 py-1 px-2 transition
             border-3 border-transparent focus:border-black/50"
      >
        {title}
        <svg
          className="w-4 h-4 pt-1"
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

      {/* Dropdown (with height animation) */}
      <div
        className="absolute -left-6  top-full w-56 overflow-hidden
         max-h-0
         group-hover:max-h-[calc(100vh-100px)]
        transition-all duration-150 ease-in-out z-20"
      >
        <div className="bg-white border mt-2 border-gray-200  ">
          <ul className="flex flex-col p-4 gap-2">
            {items.map((item, index) => (
              <li key={index}>
                <Link
                  href="#"
                  className="block text-[#000] hover:text-gray-400 rounded"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
