"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/store/cart";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart, total, count } = useCart();

  const shipping = total() >= 50 ? 0 : 9.99;
  const tax = total() * 0.08;
  const grandTotal = total() + shipping + tax;

  return (
    <>
      <Navbar />
      <main className="pt-16">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <h1 className="mb-8 text-3xl font-bold text-gray-900">Shopping Cart</h1>

          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <svg className="h-24 w-24 text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <h2 className="mt-6 text-xl font-semibold text-gray-900">Your cart is empty</h2>
              <p className="mt-2 text-gray-500">Looks like you haven&apos;t added anything yet.</p>
              <Link href="/products" className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-gray-900 px-8 text-sm font-semibold text-white hover:bg-gray-700">
                Start shopping →
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
              {/* Items */}
              <div className="lg:col-span-2">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm text-gray-500">{count()} items</p>
                  <button onClick={clearCart} className="text-sm text-red-500 hover:text-red-700">Clear cart</button>
                </div>

                <div className="flex flex-col divide-y divide-gray-100">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-5 py-6">
                      <Link href={`/products/${item.id}`} className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-2xl bg-gray-100">
                        <Image src={item.image} alt={item.name} fill className="object-cover" />
                      </Link>
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex justify-between gap-2">
                          <div>
                            <p className="text-xs text-gray-500">{item.category}</p>
                            <Link href={`/products/${item.id}`} className="text-sm font-semibold text-gray-900 hover:underline">
                              {item.name}
                            </Link>
                          </div>
                          <button onClick={() => removeItem(item.id)} className="text-gray-400 hover:text-gray-600">
                            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </button>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 rounded-full border border-gray-200 px-3 py-1">
                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="text-gray-500 hover:text-gray-900">−</button>
                            <span className="w-5 text-center text-sm font-medium">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="text-gray-500 hover:text-gray-900">+</button>
                          </div>
                          <p className="text-sm font-semibold text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <Link href="/products" className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900">
                  ← Continue shopping
                </Link>
              </div>

              {/* Summary */}
              <div>
                <div className="rounded-2xl border border-gray-200 p-6">
                  <h2 className="mb-6 text-lg font-bold text-gray-900">Order Summary</h2>
                  <div className="flex flex-col gap-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Subtotal</span>
                      <span className="font-medium">${total().toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Shipping</span>
                      <span className={`font-medium ${shipping === 0 ? "text-green-600" : ""}`}>
                        {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                      </span>
                    </div>
                    {shipping > 0 && (
                      <p className="text-xs text-gray-500">Add ${(50 - total()).toFixed(2)} more for free shipping</p>
                    )}
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Tax (8%)</span>
                      <span className="font-medium">${tax.toFixed(2)}</span>
                    </div>
                    <div className="my-2 border-t border-gray-100" />
                    <div className="flex justify-between">
                      <span className="font-bold text-gray-900">Total</span>
                      <span className="text-xl font-bold text-gray-900">${grandTotal.toFixed(2)}</span>
                    </div>
                  </div>

                  <button className="mt-6 flex h-12 w-full items-center justify-center rounded-full bg-gray-900 text-sm font-semibold text-white transition-colors hover:bg-gray-700">
                    Proceed to Checkout →
                  </button>

                  <div className="mt-4 flex items-center justify-center gap-4">
                    {["Visa", "MC", "PayPal", "Apple Pay"].map((m) => (
                      <span key={m} className="text-xs text-gray-400">{m}</span>
                    ))}
                  </div>
                </div>

                {/* Promo code */}
                <div className="mt-4 rounded-2xl border border-gray-200 p-4">
                  <p className="mb-3 text-sm font-semibold text-gray-900">Promo Code</p>
                  <div className="flex gap-2">
                    <input type="text" placeholder="Enter code" className="flex-1 rounded-full border border-gray-200 px-4 py-2 text-sm outline-none focus:border-gray-400" />
                    <button className="rounded-full bg-gray-900 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-700">Apply</button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
