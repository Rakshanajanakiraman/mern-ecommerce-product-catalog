import dotenv from "dotenv";
import mongoose from "mongoose";
import Category from "../models/Category.js";
import Product from "../models/Product.js";

dotenv.config();

const mongoUri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/ecommerce";

const categoriesData = [
  {
    name: "Electronics",
    slug: "electronics",
    description: "Latest gadgets and accessories",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Fashion",
    slug: "fashion",
    description: "Trendy clothing and accessories",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Home",
    slug: "home",
    description: "Comfort and style for your home",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Sports",
    slug: "sports",
    description: "Performance gear for every activity",
    image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Beauty",
    slug: "beauty",
    description: "Skincare and beauty essentials",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
  },
];

const productsData = [
  {
    name: "Wireless Headphones",
    description: "Immersive sound with 40-hour battery life.",
    price: 129.99,
    discount: 10,
    brand: "SoundMax",
    rating: 4.7,
    numReviews: 128,
    stock: 24,
    images: ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80"],
    specifications: [{ key: "Battery", value: "40 hours" }, { key: "Connectivity", value: "Bluetooth 5.3" }],
    isAvailable: true,
    categorySlug: "electronics",
  },
  {
    name: "Smart Watch",
    description: "Track your fitness and stay connected all day.",
    price: 199.0,
    discount: 15,
    brand: "PulseTech",
    rating: 4.8,
    numReviews: 96,
    stock: 18,
    images: ["https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80"],
    specifications: [{ key: "Display", value: "AMOLED" }, { key: "Waterproof", value: "5 ATM" }],
    isAvailable: true,
    categorySlug: "electronics",
  },
  {
    name: "Bluetooth Speaker",
    description: "Portable speaker with deep bass and crisp audio.",
    price: 89.99,
    discount: 5,
    brand: "BoomBox",
    rating: 4.5,
    numReviews: 73,
    stock: 30,
    images: ["https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80"],
    specifications: [{ key: "Range", value: "10m" }, { key: "Battery", value: "12 hours" }],
    isAvailable: true,
    categorySlug: "electronics",
  },
  {
    name: "Laptop Sleeve",
    description: "Protect your laptop in style with padded comfort.",
    price: 39.5,
    discount: 0,
    brand: "CarryPro",
    rating: 4.3,
    numReviews: 41,
    stock: 22,
    images: ["https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80"],
    specifications: [{ key: "Material", value: "Neoprene" }, { key: "Fits", value: "13-inch laptop" }],
    isAvailable: true,
    categorySlug: "electronics",
  },
  {
    name: "Denim Jacket",
    description: "A timeless jacket that pairs well with everything.",
    price: 74.0,
    discount: 10,
    brand: "Urban Thread",
    rating: 4.6,
    numReviews: 67,
    stock: 14,
    images: ["https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80"],
    specifications: [{ key: "Fit", value: "Regular" }, { key: "Fabric", value: "Denim" }],
    isAvailable: true,
    categorySlug: "fashion",
  },
  {
    name: "Leather Tote Bag",
    description: "Elegant everyday bag with room for your essentials.",
    price: 94.0,
    discount: 8,
    brand: "Vera Lane",
    rating: 4.7,
    numReviews: 58,
    stock: 16,
    images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80"],
    specifications: [{ key: "Material", value: "Genuine leather" }, { key: "Color", value: "Brown" }],
    isAvailable: true,
    categorySlug: "fashion",
  },
  {
    name: "Running Shoes",
    description: "Comfort and support for daily runs and long walks.",
    price: 109.0,
    discount: 12,
    brand: "StrideX",
    rating: 4.8,
    numReviews: 112,
    stock: 20,
    images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80"],
    specifications: [{ key: "Support", value: "Arch support" }, { key: "Weight", value: "240g" }],
    isAvailable: true,
    categorySlug: "sports",
  },
  {
    name: "Yoga Mat",
    description: "Non-slip yoga mat for home sessions and studio classes.",
    price: 34.0,
    discount: 0,
    brand: "FlexFlow",
    rating: 4.4,
    numReviews: 39,
    stock: 25,
    images: ["https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80"],
    specifications: [{ key: "Thickness", value: "6mm" }, { key: "Material", value: "TPE" }],
    isAvailable: true,
    categorySlug: "sports",
  },
  {
    name: "Ceramic Vase",
    description: "Handcrafted ceramic vase to brighten your home.",
    price: 45.0,
    discount: 0,
    brand: "Maison Studio",
    rating: 4.9,
    numReviews: 54,
    stock: 10,
    images: ["https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=800&q=80"],
    specifications: [{ key: "Color", value: "Matte white" }, { key: "Height", value: "28 cm" }],
    isAvailable: true,
    categorySlug: "home",
  },
  {
    name: "Floor Lamp",
    description: "A warm ambient lamp for cozy evenings.",
    price: 69.0,
    discount: 10,
    brand: "Luma Home",
    rating: 4.5,
    numReviews: 47,
    stock: 12,
    images: ["https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80"],
    specifications: [{ key: "Style", value: "Scandinavian" }, { key: "Bulb", value: "LED" }],
    isAvailable: true,
    categorySlug: "home",
  },
  {
    name: "Scented Candle",
    description: "A calming candle with a fresh botanical scent.",
    price: 24.0,
    discount: 5,
    brand: "Glow & Calm",
    rating: 4.6,
    numReviews: 63,
    stock: 18,
    images: ["https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=800&q=80"],
    specifications: [{ key: "Burn Time", value: "45 hours" }, { key: "Scent", value: "Lavender" }],
    isAvailable: true,
    categorySlug: "home",
  },
  {
    name: "Facial Serum",
    description: "Hydrating serum for a fresh, radiant glow.",
    price: 32.0,
    discount: 8,
    brand: "PureSkin",
    rating: 4.7,
    numReviews: 81,
    stock: 27,
    images: ["https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80"],
    specifications: [{ key: "Use", value: "Morning and night" }, { key: "Type", value: "Hydrating" }],
    isAvailable: true,
    categorySlug: "beauty",
  },
  {
    name: "Makeup Brush Set",
    description: "A complete set of soft, professional makeup brushes.",
    price: 29.0,
    discount: 0,
    brand: "Blend Studio",
    rating: 4.8,
    numReviews: 72,
    stock: 19,
    images: ["https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80"],
    specifications: [{ key: "Count", value: "10 pieces" }, { key: "Material", value: "Synthetic bristles" }],
    isAvailable: true,
    categorySlug: "beauty",
  },
];

const seedData = async () => {
  await mongoose.connect(mongoUri);

  for (const category of categoriesData) {
    await Category.findOneAndUpdate(
      { slug: category.slug },
      { $setOnInsert: category },
      { upsert: true, new: true }
    );
  }

  const categories = await Category.find({});

  for (const product of productsData) {
    const category = categories.find((c) => c.slug === product.categorySlug);
    const productPayload = {
      ...product,
      category: category?._id,
    };

    await Product.findOneAndUpdate(
      { name: product.name },
      { $setOnInsert: productPayload },
      { upsert: true, new: true }
    );
  }

  console.log("Seed data completed successfully.");
  await mongoose.disconnect();
};

seedData().catch((error) => {
  console.error("Seed error:", error);
  process.exit(1);
});
