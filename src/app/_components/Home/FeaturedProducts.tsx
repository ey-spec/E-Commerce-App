import { getproducts } from "@/api/services/home.service";
import Image from "next/image";
import Link from "next/link";
import {
  FaArrowsRotate,
  FaPlus,
  FaRegEye,
  FaRegHeart,
  FaRegStar,
  FaStar,
  FaStarHalfStroke,
} from "react-icons/fa6";
import ProductCard from "./ProductCard";

export default async function FeaturedProducts() {
  const products = await getproducts();

  return (
    <section className="container mx-auto mt-28 px-4 sm:px-8">
      {/* Title */}
      <div className="flex items-center gap-3">
        <span className="h-8 w-1.5 rounded-full bg-linear-to-b from-emerald-500 to-emerald-700" />
        <h2 className="text-3xl/9 font-bold text-gray-800">
          Featured <span className="text-emerald-600">Products</span>
        </h2>
      </div>
      {/* Grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-4 2xl:grid-cols-5">
        {products?.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </section>
  );
}
