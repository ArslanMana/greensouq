import React from "react";
import Link from "next/link";
import Image from "next/image";

const categories = [
  {
    image:
      "https://greensouq.ae/cdn/shop/collections/plant-bundles-9446964_310x404.jpg?v=1759990237",
    name: "Plant Bundle",
    link: "#",
  },
  {
    image:
      "https://greensouq.ae/cdn/shop/collections/fruit-plants-4918037_225x225.jpg?v=1759990088",
    name: "Fruit Plants",
    link: "#",
  },
  {
    image:
      "https://greensouq.ae/cdn/shop/collections/clearance-sale-9241569_310x310.jpg?v=1756298441",
    name: "Clearance sale",
    link: "#",
  },
  {
    image:
      "https://greensouq.ae/cdn/shop/files/olea-europea-or-mature-olive-tree-16-18m-100-120mm-dia-3360904_310x310.jpg?v=1756308398",
    name: "Olive Trees",
    link: "#",
  },
  {
    image:
      "https://greensouq.ae/cdn/shop/collections/boxed-greenery-7691603_310x310.jpg?v=1759991187",
    name: "Boxed Greenery",
    link: "#",
  },
  {
    image:
      "https://greensouq.ae/cdn/shop/collections/grp-pots-3813494_310x310.jpg?v=1759990903",
    name: "GRP Pots",
    link: "#",
  },
  {
    image:
      "https://greensouq.ae/cdn/shop/collections/herbs-and-vegetables-7495223_318x310.webp?v=1756298479",
    name: "Herbs and Vegetables",
    link: "#",
  },
  {
    image:
      "https://greensouq.ae/cdn/shop/collections/outdoor-plants-6547462_310x310.jpg?v=1759990487",
    name: "Outdoor Plants",
    link: "#",
  },
];

function Categories() {
  return (
    <section className="mt-16">
      <h2 className="text-2xl text-[#000] text-center">
        Top Categories this Week
      </h2>

      <div
        className="
        grid grid-cols-12 gap-x-5 gap-y-7 mt-7
        sm:gap-x-4 sm:gap-y-6
      "
      >
        {categories.map((category, index) => (
          <Link
            key={index}
            href={category.link}
            className="
              col-span-6 
              sm:col-span-4 
              md:col-span-3 
              flex flex-col items-center
            "
          >
            <div className="relative w-full aspect-square rounded-full overflow-hidden group">
              <Image
                src={category.image}
                alt={category.name}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-110"
              />
            </div>
            <div className="text-center text-[#494d41] font-bold mt-5">
              {category.name}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default Categories;
