import Link from "next/link";
import { products, categories } from "@/data/products";
import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";

export default function Home() {
  const featured = products.slice(0, 4);
  const onSale = products.filter((p) => p.badge === "Sale");

  return (
    <>
      <Navbar />
      <main className="pt-16">
        {/* Hero */}
        <section className="bg-gray-50 px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
              <div>
                <span className="inline-block rounded-full bg-gray-900 px-4 py-1.5 text-xs font-semibold text-white mb-6">
                  Free shipping on orders over $50
                </span>
                <h1 className="text-5xl font-bold leading-tight text-gray-900 sm:text-6xl">
                  Shop the{" "}
                  <span className="relative inline-block">
                    <span className="relative z-10">latest</span>
                    <span className="absolute bottom-1 left-0 right-0 h-3 bg-yellow-300 -z-0" />
                  </span>{" "}
                  trends
                </h1>
                <p className="mt-6 text-lg text-gray-600">
                  Discover our curated collection of premium products. Quality you can trust, prices you will love.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link href="/products" className="inline-flex h-12 items-center justify-center rounded-full bg-gray-900 px-8 text-sm font-semibold text-white transition-colors hover:bg-gray-700">
                    Shop now →
                  </Link>
                  <Link href="/products" className="inline-flex h-12 items-center justify-center rounded-full border border-gray-300 px-8 text-sm font-semibold text-gray-700 transition-colors hover:border-gray-400">
                    Browse categories
                  </Link>
                </div>
                <div className="mt-10 flex gap-8">
                  {[["10k+", "Happy customers"], ["500+", "Products"], ["4.9", "Average rating"]].map(([num, label]) => (
                    <div key={label}>
                      <p className="text-2xl font-bold text-gray-900">{num}</p>
                      <p className="text-sm text-gray-500">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative h-96 lg:h-[500px] rounded-3xl overflow-hidden bg-gray-200">
                <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80" alt="Shop hero" className="h-full w-full object-cover" />
              </div>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="px-4 py-16 sm:px-6">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Shop by Category</h2>
            <div className="flex flex-wrap gap-3">
              {categories.filter(c => c !== "All").map((category) => (
                <Link key={category} href={`/products?category=${category}`} className="rounded-full border border-gray-200 px-5 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:border-gray-900 hover:bg-gray-900 hover:text-white">
                  {category}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured products */}
        <section className="bg-gray-50 px-4 py-16 sm:px-6">
          <div className="mx-auto max-w-7xl">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-gray-900">Featured Products</h2>
              <Link href="/products" className="text-sm font-medium text-gray-600 hover:text-gray-900 underline">View all</Link>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
              {featured.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* Sale banner */}
        <section className="px-4 py-16 sm:px-6">
          <div className="mx-auto max-w-7xl">
            <div className="rounded-3xl bg-gray-900 px-8 py-12 text-center text-white">
              <p className="text-sm font-semibold uppercase tracking-widest text-yellow-400 mb-3">Limited time</p>
              <h2 className="text-3xl font-bold sm:text-4xl">Up to 40% off selected items</h2>
              <p className="mt-3 text-gray-400">Don&apos;t miss out on our best deals of the season</p>
              <Link href="/products" className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-white px-8 text-sm font-semibold text-gray-900 transition-colors hover:bg-gray-100">
                Shop the sale →
              </Link>
            </div>
          </div>
        </section>

        {/* On sale products */}
        <section className="bg-gray-50 px-4 py-16 sm:px-6">
          <div className="mx-auto max-w-7xl">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-gray-900">On Sale</h2>
              <Link href="/products" className="text-sm font-medium text-gray-600 hover:text-gray-900 underline">View all</Link>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
              {onSale.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
