import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function Offer() {
  const offers = [
    {
      title: "Best Seller Large Plants Bundle",
      image:
        "https://greensouq.ae/cdn/shop/files/CLEARANCE_SALE_6_429x300.jpg?v=1760514813",
      link: "#",
    },
    {
      title: "Diwali Bundle",
      image:
        "https://greensouq.ae/cdn/shop/files/Sum_mer_12_420x300.jpg?v=1760004433",
      link: "#",
    },
    {
      title: "Urban Jungle Bundle",
      image:
        "https://greensouq.ae/cdn/shop/files/Sum_mer_9_3d7e9b54-01d7-4a1a-920b-288435025624_420x300.jpg?v=1758094845",
      link: "#",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-7 gap-5">
      {offers.map((offer, index) => (
        <SmallOffer key={index} offer={offer} />
      ))}
    </div>
  );
}

function SmallOffer({ offer }) {
  return (
    <div className="relative overflow-hidden">
      <Image
        src={offer.image}
        height={1000}
        width={1000}
        className="h-auto w-full"
        alt={offer.title}
      />
      <div className="absolute bottom-5 left-5 text-white flex flex-col gap-2">
        <h3 className="text-lg text-white mb-2">{offer.title}</h3>
        <Link
          href={'/product'}
          className="bg-black w-fit text-white px-4 py-2.5 rounded hover:text-white/90 transition"
        >
          Shop Now
        </Link>
      </div>
    </div>
  );
}
