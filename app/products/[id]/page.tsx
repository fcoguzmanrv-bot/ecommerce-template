"use client";

import { use } from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/products";
import { useCart } from "@/store/cart";
import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const product = products.find((p) => p.id === Number(id));
  if (!product) notFound();

  const { addItem } = useCart();
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <>
      <Navbar />
      <main className="pt-16">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          {/* Breadcrumb */}
          <nav className="mb-8 flex items-center gap-2 text-sm text-gray-500">
            <Link href="/" className="hover:text-gray-900">Home</Link>
            <span>/</span>
            <Link href="/products" className="hover:text-gray-900">Products</Link>
            <span>/</span>
            <span className="text-gray-900">{product.name}</span>
          </nav>

          {/* Product detail */}
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            {/* Image */}
            <div className="relative aspect-square overflow-hidden rounded-3xl bg-gray-100">
              <Image src={product.image} alt={product.name} fill className="object-cover" />
              {product.badge && (
                <span className={`absolute top-4 left-4 rounded-full px-3 py-1 text-sm font-semibold ${
                  product.badge === "Sale" ? "bg-red-500 text-white" :
                  product.badge === "New" ? "bg-gray-900 text-white" :
                  "bg-orange-500 text-white"
                }`}>
                  {product.badge}
                </span>
              )}
            </div>

            {/* Info */}
            <div className="flex flex-col">
              <p className="text-sm font-medium text-gray-500">{product.category}</p>
              <h1 className="mt-2 text-3xl font-bold text-gray-900">{product.name}</h1>

              {/* Rating */}
              <div className="mt-3 flex items-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className={`h-4 w-4 ${i < Math.floor(product.rating) ? "text-yellow-400" : "text-gray-200"}`} fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-sm text-gray-500">{product.rating} · {product.reviews.toLocaleString()} reviews</span>
              </div>

              {/* Price */}
              <div className="mt-6 flex items-baseline gap-3">
                <span className="text-4xl font-bold text-gray-900">${product.price}</span>
                {product.originalPrice && (
                  <>
                    <span className="text-xl text-gray-400 line-through">${product.originalPrice}</span>
                    <span className="rounded-full bg-red-100 px-2.5 py-1 text-sm font-semibold text-red-600">
                      -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                    </span>
                  </>
                )}
              </div>

              <p className="mt-6 text-base leading-relaxed text-gray-600">{product.description}</p>

              {/* Features */}
              <div className="mt-6">
                <p className="mb-3 text-sm font-semibold text-gray-900">What&apos;s included</p>
                <ul className="flex flex-col gap-2">
                  {product.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                      <svg className="h-4 w-4 flex-shrink-0 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stock */}
              <div className="mt-6">
                <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium ${product.inStock ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"}`}>
                  <span className={`h-1.5 w-1.5 rounded-full ${product.inStock ? "bg-green-500" : "bg-red-500"}`} />
                  {product.inStock ? "In stock" : "Out of stock"}
                </span>
              </div>

              {/* Add to cart */}
              <div className="mt-8 flex gap-3">
                <button
                  onClick={() => addItem(product)}
                  disabled={!product.inStock}
                  className="flex h-12 flex-1 items-center justify-center rounded-full bg-gray-900 text-sm font-semibold text-white transition-colors hover:bg-gray-700 disabled:opacity-50"
                >
                  Add to cart
                </button>
                <button className="flex h-12 w-12 items-center justify-center rounded-full border border-gray-200 transition-colors hover:border-gray-400">
                  <svg className="h-5 w-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </button>
              </div>

              {/* Trust badges */}
              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-gray-100 pt-6">
                {[
                  { icon: "🚚", label: "Free shipping", sub: "Orders over $50" },
                  { icon: "↩️", label: "30-day returns", sub: "No questions asked" },
                  { icon: "🔒", label: "Secure checkout", sub: "SSL encrypted" },
                ].map((badge) => (
                  <div key={badge.label} className="text-center">
                    <div className="text-2xl">{badge.icon}</div>
                    <p className="mt-1 text-xs font-semibold text-gray-900">{badge.label}</p>
                    <p className="text-xs text-gray-500">{badge.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Related products */}
          {related.length > 0 && (
            <section className="mt-20">
              <h2 className="mb-8 text-2xl font-bold text-gray-900">You might also like</h2>
              <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
                {related.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
