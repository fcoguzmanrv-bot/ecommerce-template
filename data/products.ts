export type Product = {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  image: string;
  rating: number;
  reviews: number;
  description: string;
  features: string[];
  inStock: boolean;
  badge?: "New" | "Sale" | "Popular";
};

export const categories = [
  "All",
  "Electronics",
  "Clothing",
  "Home & Garden",
  "Sports",
  "Books",
];

export const products: Product[] = [
  {
    id: 1,
    name: "Wireless Noise-Cancelling Headphones",
    price: 79.99,
    originalPrice: 129.99,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80",
    rating: 4.8,
    reviews: 2341,
    description: "Premium wireless headphones with active noise cancellation, 30-hour battery life, and exceptional sound quality. Perfect for work, travel, and everyday listening.",
    features: ["Active Noise Cancellation", "30-hour battery", "Bluetooth 5.0", "Foldable design", "Built-in microphone"],
    inStock: true,
    badge: "Sale",
  },
  {
    id: 2,
    name: "Minimalist Leather Watch",
    price: 149.99,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80",
    rating: 4.6,
    reviews: 892,
    description: "Elegant minimalist watch with genuine leather strap, sapphire crystal glass, and precision Swiss movement. A timeless accessory for any occasion.",
    features: ["Swiss movement", "Sapphire crystal", "Genuine leather strap", "Water resistant 50m", "2-year warranty"],
    inStock: true,
    badge: "Popular",
  },
  {
    id: 3,
    name: "Premium Cotton T-Shirt",
    price: 29.99,
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80",
    rating: 4.4,
    reviews: 1567,
    description: "Ultra-soft 100% organic cotton t-shirt with a relaxed fit. Available in multiple colors and sizes. Sustainably made and ethically sourced.",
    features: ["100% organic cotton", "Relaxed fit", "Pre-shrunk", "Available S-XXL", "Machine washable"],
    inStock: true,
    badge: "New",
  },
  {
    id: 4,
    name: "Portable Bluetooth Speaker",
    price: 59.99,
    originalPrice: 89.99,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&q=80",
    rating: 4.7,
    reviews: 3201,
    description: "360-degree surround sound with deep bass. Waterproof and dustproof design makes it perfect for outdoor adventures. 12-hour playtime.",
    features: ["360° surround sound", "Waterproof IPX7", "12-hour battery", "Built-in mic", "USB-C charging"],
    inStock: true,
    badge: "Sale",
  },
  {
    id: 5,
    name: "Yoga Mat Pro",
    price: 45.99,
    category: "Sports",
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500&q=80",
    rating: 4.5,
    reviews: 678,
    description: "Professional-grade yoga mat with superior grip, alignment lines, and extra cushioning. Non-slip surface for confident practice on any floor.",
    features: ["6mm thick cushioning", "Non-slip surface", "Alignment lines", "Carrying strap included", "Eco-friendly TPE"],
    inStock: true,
  },
  {
    id: 6,
    name: "Ceramic Plant Pot Set",
    price: 34.99,
    category: "Home & Garden",
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500&q=80",
    rating: 4.3,
    reviews: 445,
    description: "Set of 3 handcrafted ceramic pots in graduated sizes. Minimalist design with drainage holes and bamboo saucers. Perfect for succulents and small plants.",
    features: ["Set of 3 sizes", "Drainage holes included", "Bamboo saucers", "Handcrafted", "Indoor/outdoor use"],
    inStock: true,
    badge: "New",
  },
  {
    id: 7,
    name: "Running Shoes Ultra",
    price: 119.99,
    originalPrice: 159.99,
    category: "Sports",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80",
    rating: 4.9,
    reviews: 4521,
    description: "Lightweight, responsive running shoes with advanced foam technology for maximum energy return. Breathable mesh upper and durable rubber outsole.",
    features: ["Advanced foam cushioning", "Breathable mesh upper", "Reflective details", "Available sizes 5-13", "Unisex design"],
    inStock: true,
    badge: "Popular",
  },
  {
    id: 8,
    name: "The Art of Simplicity",
    price: 19.99,
    category: "Books",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500&q=80",
    rating: 4.6,
    reviews: 234,
    description: "A practical guide to minimalist living, focused productivity, and finding clarity in a complex world. Bestseller with over 500,000 copies sold worldwide.",
    features: ["320 pages", "Hardcover edition", "Includes workbook", "International bestseller", "Available in 12 languages"],
    inStock: true,
  },
];
