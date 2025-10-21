"use client";
import Image from "next/image";
import { useState, useRef, useLayoutEffect } from "react";

export default function Product() {
  const [height_1, setHeight_1] = useState("0px");
  const [height, setHeight] = useState("auto");
  const [z, setZ] = useState("z-10");

  const firstImage =
    "https://greensouq.ae/cdn/shop/files/money-tree-pachira-aquatica-twisted-trunk-130-150cm-shjr-almal-5841111_210x210.jpg?v=1757512179";
  const secondImage =
    "https://greensouq.ae/cdn/shop/files/money-tree-pachira-aquatica-twisted-trunk-130-150cm-shjr-almal-3478654_210x210.jpg?v=1757512178";

  const ref = useRef();
  const ref_1 = useRef();

  // hover helper - only active on large screens
  function helper(show = false) {
    if (window.innerWidth < 1024) {
      return;
    }

    if (show && ref.current) {
      setHeight_1(ref.current.scrollHeight + "px");
      setZ("z-20");
    } else {
      setHeight_1(0);
      setZ("z-10");
    }
  }

  useLayoutEffect(() => {
    if (window.innerWidth < 1024) {
      setHeight_1("auto");
      setHeight("auto");
      return;
    }
    if (ref_1.current) {
      setHeight(ref_1.current.scrollHeight + "px");
    }
  }, []);

  return (
    <div
      ref={ref_1}
      style={{ height: height }}
      onMouseEnter={() => helper(true)}
      onMouseLeave={() => helper(false)}
      className={`col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3 xl:col-span-2 overflow-visible group relative ${z}`}
    >
      <div className="p-4 bg-white border border-[rgba(128,128,128,0.16)] shadow-[0_1px_4px_#8080801c] group-hover:lg:absolute left-0 top-0 w-full">
        <div className="relative w-full aspect-square">
          {/* First Image */}
          <Image
          draggable={false}
            src={firstImage}
            alt="Money Tree"
            fill
            className="object-cover transition-opacity duration-150 group-hover:lg:opacity-0 rounded"
          />

          {/* Second Image */}
          <Image
            src={secondImage}
            alt="Money Tree Hover"
            fill
            className="object-cover transition-opacity duration-150 opacity-0 group-hover:lg:opacity-100 rounded"
          />

          {/* Sale Badge */}
          <span className="absolute bottom-0 left-0 bg-[#494d41] text-white text-sm font-bold px-1 py-0.5 z-10">
            Sale
          </span>
        </div>

        <div className="flex flex-col gap-1 mt-2">
          <h3 className="font-semibold text-sm group-hover:text-gray-600">
            Money Tree Pachira Aquatica, "Twisted Trunk" 130 - 150cm شجرة المال
          </h3>

          <div className="gap-2">
            <span className="block line-through text-sm">
              Dhs. 355.00 - Dhs. 535.00
            </span>
            <span className="block mt-1">Dhs. 250.00 - Dhs. 385.00</span>
          </div>

          {/* Buttons container (only expands on lg+) */}
          <div
            ref={ref}
            style={{ height: height_1 }}
            className="overflow-hidden transition-[height] duration-300"
          >
            <div className="gap-2 flex flex-col lg:flex-row py-1">
              <button className="flex-1 border border-black whitespace-nowrap   text-sm  py-2 z-10 px-2 hover:shadow-sm transition">
                Quick shop
              </button>
              <button className="flex-1 whitespace-nowrap bg-black text-white text-sm px-2 py-2 rounded hover:text-white/90 transition">
                Choose Options
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
