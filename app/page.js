import Image from "next/image";
import Offer from "./_components/home/Offer";
import Categories from "./_components/home/Categories";
import CommonProducts from "./_components/home/CommonProducts";
import Newsletter from "./_components/News_letter";
import Slider from "./_components/home/Slider";
export default function page() {
  return (
    <div className="px-6">
      <div className="max-w-[86.25rem] w-full mx-auto">
        <Image
          width={2000}
          height={2000}
          alt="home-main"
          className="w-full object-cover h-[37.5rem]"
          src={
            "https://greensouq.ae/cdn/shop/files/coverpicturefixedWEPB12_2000x.webp?v=1760012843"
          }
        />
        <Offer />
        <Categories />
        <CommonProducts heading={"Top Selling Indoor Plants"} />
        <Slider />
        <Newsletter />
      </div>
    </div>
  );
}
