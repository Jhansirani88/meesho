import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // 1. Create Admin User & Regular User
  const adminPassword = await bcrypt.hash("admin123", 10);
  const userPassword = await bcrypt.hash("user123", 10);

  const admin = await prisma.user.upsert({
    where: { email: "admin@meesho.com" },
    update: {},
    create: {
      name: "Admin Store Manager",
      email: "admin@meesho.com",
      password: adminPassword,
      role: "ADMIN",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80",
    },
  });

  const customer = await prisma.user.upsert({
    where: { email: "john@example.com" },
    update: {},
    create: {
      name: "John Doe",
      email: "john@example.com",
      password: userPassword,
      role: "USER",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    },
  });

  console.log(`Created users: Admin (${admin.email}), Customer (${customer.email})`);

  // 2. Create Categories
  const categoriesData = [
    {
      name: "Fashion & Ethnic Wear",
      slug: "fashion-ethnic-wear",
      image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=80",
    },
    {
      name: "Electronics & Gadgets",
      slug: "electronics-gadgets",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
    },
    {
      name: "Home & Kitchen",
      slug: "home-kitchen",
      image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800&q=80",
    },
    {
      name: "Beauty & Footwear",
      slug: "beauty-footwear",
      image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80",
    },
  ];

  const categoriesMap: Record<string, string> = {};

  for (const cat of categoriesData) {
    const createdCat = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: { name: cat.name, image: cat.image },
      create: cat,
    });
    categoriesMap[cat.slug] = createdCat.id;
  }

  console.log("Created categories successfully.");

  // 3. Create Demo Products
  const productsData = [
    {
      name: "Embroidered Anarkali Kurta Set",
      slug: "embroidered-anarkali-kurta-set",
      description: "Premium handcrafted silk blend Anarkali Kurta set with matching dupatta and trousers. Elegant floral embroidery design.",
      price: 1499,
      compareAtPrice: 2999,
      stock: 45,
      images: [
        "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=80",
        "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=800&q=80",
      ],
      isFeatured: true,
      isBestSeller: true,
      isNewArrival: false,
      categoryId: categoriesMap["fashion-ethnic-wear"],
    },
    {
      name: "Wireless Noise-Canceling Earbuds",
      slug: "wireless-noise-canceling-earbuds",
      description: "True wireless stereo earbuds featuring active noise cancellation, 30-hour playback, IPX5 water resistance, and deep bass boost.",
      price: 2499,
      compareAtPrice: 4999,
      stock: 120,
      images: [
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
        "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80",
      ],
      isFeatured: true,
      isBestSeller: true,
      isNewArrival: true,
      categoryId: categoriesMap["electronics-gadgets"],
    },
    {
      name: "Smart Fitness Watch Ultra",
      slug: "smart-fitness-watch-ultra",
      description: "Full HD AMOLED touch screen smartwatch with SpO2 monitor, heart rate tracker, 100+ sport modes, and Bluetooth calling.",
      price: 3299,
      compareAtPrice: 6999,
      stock: 85,
      images: [
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80",
        "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800&q=80",
      ],
      isFeatured: true,
      isBestSeller: false,
      isNewArrival: true,
      categoryId: categoriesMap["electronics-gadgets"],
    },
    {
      name: "Non-Stick Ceramic Cookware Set 5-Piece",
      slug: "non-stick-ceramic-cookware-set",
      description: "Non-toxic ceramic coated induction cookware set including frying pan, kadai with glass lid, sauce pan, and spatula.",
      price: 1899,
      compareAtPrice: 3499,
      stock: 30,
      images: [
        "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800&q=80",
        "https://images.unsplash.com/photo-1584992236310-6edddc08acff?w=800&q=80",
      ],
      isFeatured: false,
      isBestSeller: true,
      isNewArrival: false,
      categoryId: categoriesMap["home-kitchen"],
    },
    {
      name: "Handwoven Cotton Bedspread & Pillow Covers",
      slug: "handwoven-cotton-bedspread",
      description: "King size 100% breathable pure cotton bedsheet with geometric traditional print and matching pillow covers.",
      price: 999,
      compareAtPrice: 1999,
      stock: 60,
      images: [
        "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80",
      ],
      isFeatured: false,
      isBestSeller: false,
      isNewArrival: true,
      categoryId: categoriesMap["home-kitchen"],
    },
    {
      name: "Leather Casual Sneakers",
      slug: "leather-casual-sneakers",
      description: "Ultra-comfortable lightweight leather sneakers with cushioned orthotic insoles and durable anti-skid rubber sole.",
      price: 1799,
      compareAtPrice: 3299,
      stock: 50,
      images: [
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",
        "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=800&q=80",
      ],
      isFeatured: true,
      isBestSeller: true,
      isNewArrival: true,
      categoryId: categoriesMap["beauty-footwear"],
    },
  ];

  for (const prod of productsData) {
    await prisma.product.upsert({
      where: { slug: prod.slug },
      update: prod,
      create: prod,
    });
  }

  console.log("Seeding finished successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
