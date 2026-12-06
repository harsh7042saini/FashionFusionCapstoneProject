const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("../models/Product");

dotenv.config();

const products = [
  // MEN'S COLLECTION
  {
    name: "Classic Beige Blazer",
    description: "Premium tailored blazer for a sophisticated everyday look.",
    price: 2499,
    oldPrice: 3499,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=700",
    category: "Men",
    stock: 25,
    sizes: ["S", "M", "L", "XL"],
    badge: "BEST SELLER",
    featured: true
  },
  {
    name: "Urban Black Jacket",
    description: "Modern black jacket with a premium streetwear finish.",
    price: 1999,
    oldPrice: 2999,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=700",
    category: "Men",
    stock: 20,
    sizes: ["M", "L", "XL"],
    badge: "TRENDING",
    featured: true
  },
  {
    name: "Classic White Shirt",
    description: "Elegant white shirt for formal and casual occasions.",
    price: 1299,
    oldPrice: 1799,
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=700",
    category: "Men",
    stock: 30,
    sizes: ["S", "M", "L", "XL"],
    badge: "POPULAR"
  },
  {
    name: "Premium Casual Hoodie",
    description: "Comfortable premium hoodie for everyday styling.",
    price: 1499,
    oldPrice: 2199,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=700",
    category: "Men",
    stock: 18,
    sizes: ["M", "L", "XL"],
    badge: "NEW"
  },
  {
    name: "Minimal Denim Jacket",
    description: "Timeless denim jacket with a modern silhouette.",
    price: 1899,
    oldPrice: 2599,
    image: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=700",
    category: "Men",
    stock: 15,
    sizes: ["S", "M", "L"],
    badge: "NEW"
  },
  {
    name: "Classic Black T-Shirt",
    description: "Essential black cotton t-shirt with a premium fit.",
    price: 799,
    oldPrice: 1199,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700",
    category: "Men",
    stock: 40,
    sizes: ["S", "M", "L", "XL"],
    badge: "POPULAR"
  },
  {
    name: "Slim Fit Trousers",
    description: "Modern slim fit trousers for effortless elegance.",
    price: 1599,
    oldPrice: 2199,
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=700",
    category: "Men",
    stock: 20,
    sizes: ["30", "32", "34", "36"],
    badge: "SALE"
  },
  {
    name: "Premium Oversized Sweatshirt",
    description: "Relaxed oversized sweatshirt for modern street fashion.",
    price: 1399,
    oldPrice: 1899,
    image: "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=700",
    category: "Men",
    stock: 22,
    sizes: ["M", "L", "XL"],
    badge: "TRENDING"
  },

  // WOMEN'S COLLECTION
  {
    name: "Elegant Summer Dress",
    description: "Beautiful summer dress with an elegant silhouette.",
    price: 1899,
    oldPrice: 2699,
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=700",
    category: "Women",
    stock: 20,
    sizes: ["XS", "S", "M", "L"],
    badge: "BEST SELLER",
    featured: true
  },
  {
    name: "Floral Midi Dress",
    description: "Beautiful floral midi dress for special occasions.",
    price: 2199,
    oldPrice: 2999,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=700",
    category: "Women",
    stock: 15,
    sizes: ["S", "M", "L"],
    badge: "NEW"
  },
  {
    name: "Premium Beige Outfit",
    description: "Minimal beige outfit for a sophisticated appearance.",
    price: 2499,
    oldPrice: 3299,
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700",
    category: "Women",
    stock: 18,
    sizes: ["XS", "S", "M", "L"],
    badge: "TRENDING"
  },
  {
    name: "Classic Women's Blazer",
    description: "Tailored blazer designed for modern professional fashion.",
    price: 2299,
    oldPrice: 3199,
    image: "https://images.unsplash.com/photo-1548624149-f3232b5f2b0e?w=700",
    category: "Women",
    stock: 15,
    sizes: ["S", "M", "L"],
    badge: "POPULAR"
  },
  {
    name: "Chic Black Dress",
    description: "Timeless black dress for elegant evening styling.",
    price: 1999,
    oldPrice: 2799,
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=700",
    category: "Women",
    stock: 20,
    sizes: ["XS", "S", "M", "L"],
    badge: "BEST SELLER"
  },
  {
    name: "Casual Denim Jeans",
    description: "Comfortable everyday denim with a flattering fit.",
    price: 1499,
    oldPrice: 1999,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=700",
    category: "Women",
    stock: 25,
    sizes: ["26", "28", "30", "32"],
    badge: "SALE"
  },
  {
    name: "Premium White Top",
    description: "Minimal white top for effortless everyday styling.",
    price: 999,
    oldPrice: 1499,
    image: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=700",
    category: "Women",
    stock: 30,
    sizes: ["XS", "S", "M", "L"],
    badge: "NEW"
  },
  {
    name: "Modern Co-ord Set",
    description: "Stylish matching co-ord set for a polished look.",
    price: 2799,
    oldPrice: 3599,
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=700",
    category: "Women",
    stock: 12,
    sizes: ["S", "M", "L"],
    badge: "TRENDING"
  },

  // SHOES
  {
    name: "Premium White Sneakers",
    description: "Versatile white sneakers for everyday fashion.",
    price: 2999,
    oldPrice: 3999,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
    category: "Shoes",
    stock: 20,
    sizes: ["7", "8", "9", "10"],
    badge: "BEST SELLER",
    featured: true
  },
  {
    name: "Classic Running Shoes",
    description: "Lightweight running shoes with a comfortable fit.",
    price: 2499,
    oldPrice: 3299,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
    category: "Shoes",
    stock: 25,
    sizes: ["7", "8", "9", "10"],
    badge: "POPULAR"
  },
  {
    name: "Urban Street Sneakers",
    description: "Modern sneakers inspired by urban street fashion.",
    price: 2799,
    oldPrice: 3599,
    image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=700",
    category: "Shoes",
    stock: 15,
    sizes: ["7", "8", "9", "10"],
    badge: "TRENDING"
  },
  {
    name: "Classic Leather Shoes",
    description: "Elegant formal shoes with a timeless design.",
    price: 3499,
    oldPrice: 4499,
    image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=700",
    category: "Shoes",
    stock: 12,
    sizes: ["7", "8", "9", "10"],
    badge: "PREMIUM"
  },
  {
    name: "Casual Canvas Sneakers",
    description: "Lightweight canvas shoes for relaxed everyday outfits.",
    price: 1599,
    oldPrice: 2199,
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=700",
    category: "Shoes",
    stock: 25,
    sizes: ["6", "7", "8", "9"],
    badge: "NEW"
  },
  {
    name: "Minimal Black Sneakers",
    description: "Minimal black sneakers for versatile styling.",
    price: 2299,
    oldPrice: 2999,
    image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=700",
    category: "Shoes",
    stock: 18,
    sizes: ["7", "8", "9", "10"],
    badge: "POPULAR"
  },

  // WATCHES
  {
    name: "Luxury Minimal Watch",
    description: "Elegant minimalist wristwatch for timeless styling.",
    price: 2199,
    oldPrice: 2999,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
    category: "Watches",
    stock: 15,
    sizes: ["Free Size"],
    badge: "BEST SELLER",
    featured: true
  },
  {
    name: "Classic Silver Watch",
    description: "Sophisticated silver watch for modern fashion lovers.",
    price: 2999,
    oldPrice: 3999,
    image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=700",
    category: "Watches",
    stock: 12,
    sizes: ["Free Size"],
    badge: "PREMIUM"
  },
  {
    name: "Modern Black Watch",
    description: "Contemporary black wristwatch with a bold design.",
    price: 2499,
    oldPrice: 3499,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=700",
    category: "Watches",
    stock: 18,
    sizes: ["Free Size"],
    badge: "TRENDING"
  },
  {
    name: "Elegant Gold Watch",
    description: "Luxury-inspired gold finish wristwatch.",
    price: 3299,
    oldPrice: 4299,
    image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=700",
    category: "Watches",
    stock: 10,
    sizes: ["Free Size"],
    badge: "NEW"
  },
  {
    name: "Classic Leather Strap Watch",
    description: "Timeless leather strap watch with a premium finish.",
    price: 1899,
    oldPrice: 2599,
    image: "https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=700",
    category: "Watches",
    stock: 15,
    sizes: ["Free Size"],
    badge: "POPULAR"
  },

  // ACCESSORIES
  {
    name: "Premium Sunglasses",
    description: "Modern sunglasses designed to complete your look.",
    price: 1299,
    oldPrice: 1899,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700",
    category: "Accessories",
    stock: 20,
    sizes: ["Free Size"],
    badge: "TRENDING"
  },
  {
    name: "Luxury Leather Handbag",
    description: "Elegant handbag with a refined premium finish.",
    price: 2999,
    oldPrice: 3999,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700",
    category: "Accessories",
    stock: 12,
    sizes: ["Free Size"],
    badge: "BEST SELLER"
  },
  {
    name: "Minimal Leather Wallet",
    description: "Compact wallet with a sophisticated design.",
    price: 999,
    oldPrice: 1499,
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=700",
    category: "Accessories",
    stock: 25,
    sizes: ["Free Size"],
    badge: "POPULAR"
  },
  {
    name: "Classic Leather Belt",
    description: "Versatile belt for formal and casual styling.",
    price: 899,
    oldPrice: 1299,
    image: "https://images.unsplash.com/photo-1624222247344-550fb8ba6f07?w=700",
    category: "Accessories",
    stock: 20,
    sizes: ["Free Size"],
    badge: "NEW"
  },
  {
    name: "Premium Fashion Backpack",
    description: "Stylish everyday backpack with a modern design.",
    price: 1799,
    oldPrice: 2499,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700",
    category: "Accessories",
    stock: 15,
    sizes: ["Free Size"],
    badge: "TRENDING"
  },

  // TRENDING
  {
    name: "Signature Streetwear Look",
    description: "Contemporary streetwear style for a bold appearance.",
    price: 1899,
    oldPrice: 2699,
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=700",
    category: "Trending",
    stock: 18,
    sizes: ["S", "M", "L", "XL"],
    badge: "TRENDING",
    featured: true
  },
  {
    name: "Premium Everyday Outfit",
    description: "A curated modern outfit for everyday fashion.",
    price: 2299,
    oldPrice: 3199,
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=700",
    category: "Trending",
    stock: 14,
    sizes: ["S", "M", "L"],
    badge: "NEW"
  },
  {
    name: "Modern Fashion Edit",
    description: "Fresh seasonal fashion selection with premium styling.",
    price: 2599,
    oldPrice: 3499,
    image: "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=700",
    category: "Trending",
    stock: 16,
    sizes: ["S", "M", "L", "XL"],
    badge: "BEST SELLER"
  }
];

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    // Existing products will be replaced by this demo catalog.
    await Product.deleteMany({});

    await Product.insertMany(products);

    console.log(`${products.length} products added successfully!`);

    await mongoose.disconnect();
    process.exit(0);

  } catch (error) {
    console.error("Seeding Error:", error.message);
    await mongoose.disconnect();
    process.exit(1);
  }
};

seedProducts();