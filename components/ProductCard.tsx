"use client";

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/data/products";
import { useCart } from "@/store/cart";

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <div className="group relative flex flex-col">
      {/* Image */}
      <Link href={`/products/${product.id}`} className="relative overflow-hidden rounded-2xl bg-gray-100 aspect-square">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.badge && (
          <span className={`absolute top-3 left-3 rounded-full px-2.5 py-1 text-xs font-semibold ${
            product.badge === "Sale" ? "bg-red-500 text-white" :
            product.badge === "New" ? "bg-gray-900 text-white" :
            "bg-orange-500 text-white"
          }`}>
            {product.badge}
          </span>
        )}
        <button
          onClick={(e) => { e.preventDefault(); addItem(product); }}
          className="absolute bottom-3 left-3 right-3 translate-y-12 rounded-full bg-white py-2.5 text-sm font-semibold text-gray-900 opacity-0 shadow-lg transition-all duration-300 hover:bg-gray-900 hover:text-white group-hover:translate-y-0 group-hover:opacity-100"
        >
          Add to cart
        </button>
      </Link>

      {/* Info */}
      <div className="mt-3 flex flex-col gap-1">
        <p className="text-xs text-gray-500">{product.category}</p>
        <Link href={`/products/${product.id}`} className="text-sm font-medium text-gray-900 hover:underline line-clamp-2">
          {product.name}
        </Link>
        <div className="flex items-center gap-1">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className={`h-3.5 w-3.5 ${i < Math.floor(product.rating) ? "text-yellow-400" : "text-gray-200"}`} fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className="text-xs text-gray-500">({product.reviews.toLocaleString()})</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-base font-semibold text-gray-900">${product.price}</span>
          {product.originalPrice && (
            <span className="text-sm text-gray-400 line-through">${product.originalPrice}</span>
          )}
        </div>
      </div>
    </div>
  );
}
