"use client";
import React, { useState } from "react";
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

export default function SidebarMenu({ show, setShow }) {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/40 transition-opacity duration-300 z-50  ${
          show ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setShow(false)}
      ></div>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-72  bg-white shadow-2xl z-50 transition-transform duration-500 ease-in-out
        ${show ? "translate-x-0" : "-translate-x-full"}
        overflow-y-auto`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800">Login</h2>
          <button
            onClick={() => setShow(false)}
            className="text-gray-500 hover:text-gray-700"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="flex flex-col divide-y divide-gray-200">
          {menus.map((menu, index) => (
            <div key={index}>
              {/* Accordion Header */}
              <button
                onClick={() => toggleAccordion(index)}
                className="flex justify-between items-center w-full px-4 py-3 text-left text-gray-800 hover:bg-gray-50 font-medium"
              >
                {menu.title}
                <svg
                  className={`w-5 h-5 transition-transform duration-300 ${
                    activeIndex === index ? "rotate-180" : "rotate-0"
                  }`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {/* Accordion Content */}
              <div
                className={`transition-[max-height] duration-300 overflow-hidden ${
                  activeIndex === index ? "max-h-[500px]" : "max-h-0"
                }`}
              >
                <ul className="flex flex-col gap-2 px-6 py-3 bg-gray-50">
                  {menu.items.map((item, i) => (
                    <li key={i}>
                      <Link
                        href="#"
                        className="block text-gray-700 hover:text-c-green transition"
                      >
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}

          {/* Simple Links */}
          <div className="flex flex-col py-2 bg-gray-100">
            {simpleLinks.map((link, index) => (
              <Link
                key={index}
                href="#"
                className="px-4 py-2 text-gray-800 hover:bg-gray-200 transition"
              >
                {link}
              </Link>
            ))}
          </div>
        </div>
      </aside>
    </>
  );
}
