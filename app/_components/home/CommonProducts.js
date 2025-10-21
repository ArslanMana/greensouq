import React from "react";
import Link from "next/link.js";
import Product from "./Product.js";
export default function CommonProducts({ heading }) {
  return (
    <div className="mt-16">
      <h2 className="text-2xl mb-8  text-[#000] text-center">{heading}</h2>
      <div className="grid gap-4 grid-cols-12 xl:grid-cols-10">
        <Product />
        <Product />
        <Product />
        <Product />
        <Product />
        <Product />
        <Product />
        <Product />
        <Product />
        <Product />
      </div>
      <div className="flex justify-center">
        <Link
          href={""}
          className="bg-black w-fit mt-6  text-white px-5 py-2.5 rounded hover:text-white/90 transition"
        >
          Shop Collection
        </Link>
      </div>
    </div>
  );
}
