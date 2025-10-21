import React from "react";
import SliderParent from "../_components/home/Slider";

export default function page() {
  return (
    <>
      <div className="px-6">
        <div className="max-w-[86.25rem] w-full mx-auto  pt-10 grid md:grid-cols-2 gap-10">
          {/* Left: Product Image */}
          <div className="flex items-start justify-center   overflow-hidden">
            <img
              src="https://greensouq.ae/cdn/shop/files/bestseller-plants-bundle-areca-palm-11-12m-monstera-deliciosa-10-13m-strelizia-nicolai-10-13m-in-white-ceramic-pot-9500148.jpg?v=1760552709&width=800" // Replace with your actual image
              alt="Bestseller Plants Bundle"
              className="w-full h-auto object-cover"
            />
          </div>

          {/* Right: Product Details */}
          <div>
            {/* Title */}
            <h1 className="text-2xl md:text-4xl ">
              Bestseller Plants Bundle (Areca Palm 1.1–1.2m, Monstera Deliciosa
              1.0–1.3m, Strelizia Nicolai 1.0–1.3m) in White Ceramic Pot
            </h1>

            {/* Price */}
            <div className="mt-3 flex items-center gap-2">
              <span className="bg-[#494d41] text-white text-sm font-bold px-1 py-0.5 z-10">
                Sale
              </span>
              <span className="line-through font-medium text-xl text-[#464646]">
                Dhs. 1,400.00
              </span>
              <span className="text-xl  text-[#494d41]">Dhs. 1,050.00</span>
            </div>

            {/* Quantity Section */}
            <div className="mt-6 flex flex-col sm:flex-row gap-4">
              {/* Quantity Selector */}
              <div className="flex items-center justify-between w-full sm:w-1/2 border border-black rounded-md overflow-hidden">
                <button className="w-12 h-12 border-r border-black  hover:bg-gray-100 text-xl">
                  –
                </button>
                <input
                  type="number"
                  min="1"
                  className="flex-1  text-center 0  outline-none appearance-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                  defaultValue="1"
                />
                <button className="w-12 h-12 border-l border-black  hover:bg-gray-100 text-xl">
                  +
                </button>
              </div>

              {/* Add to Cart Button */}
              <button className="w-full sm:w-1/2 border border-black  px-6 py-3 rounded-md font-medium hover:bg-gray-100 transition">
                Add to cart
              </button>
            </div>

            {/* Buttons */}

            <button className="w-full  bg-black mt-4 text-white hover:text-white/90 px-6 py-3 rounded-md font-medium  transition">
              Buy it now
            </button>

            {/* Free returns section */}
            <div className="mt-6 rounded-md p-4 bg-gray-100 text-sm ">
              <div className="flex items-start gap-2">
                {/* Placeholder for your icon */}
                <svg
                  aria-hidden="true"
                  focusable="false"
                  role="presentation"
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  className="shrink-0"
                  viewBox="0 0 44 44"
                  fill="none"
                >
                  {" "}
                  <path
                    d="M1.375 22C1.375 27.4701 3.54798 32.7161 7.41592 36.5841C11.2839 40.452 16.5299 42.625 22 42.625C27.4701 42.625 32.7161 40.452 36.5841 36.5841C40.452 32.7161 42.625 27.4701 42.625 22C42.625 16.5299 40.452 11.2839 36.5841 7.41592C32.7161 3.54798 27.4701 1.375 22 1.375C16.5299 1.375 11.2839 3.54798 7.41592 7.41592C3.54798 11.2839 1.375 16.5299 1.375 22V22Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>{" "}
                  <path
                    d="M16.5 15.125H31.625"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>{" "}
                  <path
                    d="M26.125 9.625L31.625 15.125L26.125 20.625"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>{" "}
                  <path
                    d="M27.5 28.875H12.375"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>{" "}
                  <path
                    d="M17.875 34.375L12.375 28.875L17.875 23.375"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>{" "}
                </svg>
                <div className="flex-1">
                  <p className="text-black text-lg font-semibold">
                    Free returns on all eligible orders
                  </p>
                  <p>
                    You have 7 days to request a return. All sale items are
                    final sale.
                  </p>
                </div>
              </div>
            </div>

            {/* Description */}
            <p className="mt-6">
              Bestseller Plants Bundle is perfect for indoor spaces, does well
              in low to moderate light and doesn’t need much water. Perfect for
              working places to have a glimpse of nature!
            </p>

            {/* List of Plants */}
            <ul className="mt-4 text-black py-5  text-3xl space-y-5">
              <li>1x Areca Palm 1.1–1.2m</li>
              <li>1x Monstera Deliciosa 1.0–1.3m</li>
              <li>1x Strelizia Nicolai 1.0–1.3m</li>
            </ul>

            {/* Why These Plants */}
            <div className="mt-6">
              <h2 className=" mb-2">
                🌿 Why these Plants Are Great for Offices
              </h2>
              <ul className=" space-y-2 list-disc ml-5">
                <li>
                  <strong>Low Maintenance:</strong> Succulents and other indoor
                  plants need very little care.
                </li>
                <li>
                  <strong>Stress Relief:</strong> Being around plants can help
                  you feel calmer and more relaxed.
                </li>
                <li>
                  <strong>Mental Health Boost:</strong> Studies show plants can
                  help with anxiety, depression, and recovery from illness.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <SliderParent />
    </>
  );
}
