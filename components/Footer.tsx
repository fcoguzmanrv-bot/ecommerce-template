import Link from "next/link";

const links = {
  Shop: ["All Products", "New Arrivals", "Sale", "Best Sellers"],
  Support: ["FAQ", "Shipping", "Returns", "Contact"],
  Company: ["About", "Blog", "Careers", "Press"],
};

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          <div className="col-span-2 sm:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-900">
                <span className="text-sm font-bold text-white">S</span>
              </div>
              <span className="text-lg font-bold text-gray-900">ShopKit</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-gray-500">
              Premium e-commerce template built with Next.js, TypeScript and Tailwind CSS.
            </p>
          </div>
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <p className="mb-4 text-sm font-semibold text-gray-900">{category}</p>
              <ul className="flex flex-col gap-3">
                {items.map((item) => (
                  <li key={item}>
                    <Link href="/products" className="text-sm text-gray-500 transition-colors hover:text-gray-900">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-gray-100 pt-8 sm:flex-row">
          <p className="text-sm text-gray-400">© 2026 ShopKit. All rights reserved.</p>
          <div className="flex gap-6">
            {["Twitter", "Instagram", "GitHub"].map((s) => (
              <Link key={s} href="#" className="text-sm text-gray-400 hover:text-gray-900">{s}</Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
