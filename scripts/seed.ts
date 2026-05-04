import { createClient } from "@supabase/supabase-js";
import { categories } from "./data/categories";
import { products } from "./data/products";
import { sizes } from "./data/sizes";
import { users } from "./data/users";
import { paymentMethods } from "./data/payment-methods";
import { productColors } from "./data/product-colors";


const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || "";
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || "";

if (!supabaseUrl || !supabaseAnonKey) {
  console.error(
    "❌ Error: VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY must be set in .env file"
  );
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Function to reset database (delete all data)
async function resetDatabase() {
  console.log("🗑️  Resetting database...");

  try {
    // Delete in reverse order of dependencies
    console.log("   Deleting order items...");
    await supabase.from("order_items").delete().neq("id", "00000000-0000-0000-0000-000000000000");

    console.log("   Deleting orders...");
    await supabase.from("orders").delete().neq("id", "00000000-0000-0000-0000-000000000000");

    console.log("   Deleting product colors..."); // ADD THIS
    await supabase.from("product_colors").delete().neq("id", "00000000-0000-0000-0000-000000000000");

    console.log("   Deleting product sizes...");
    await supabase.from("product_sizes").delete().neq("id", "00000000-0000-0000-0000-000000000000");

    console.log("   Deleting products...");
    await supabase.from("products").delete().neq("id", "00000000-0000-0000-0000-000000000000");

    console.log("   Deleting categories...");
    await supabase.from("categories").delete().neq("id", "00000000-0000-0000-0000-000000000000");

    console.log("   Deleting users from public.users...");
    await supabase.from("users").delete().neq("id", "00000000-0000-0000-0000-000000000000");

    console.log("   Deleting payment methods...");
    await supabase.from("payment_methods").delete().neq("id", "00000000-0000-0000-0000-000000000000");

    console.log("✅ Database reset completed!\n");
  } catch (error) {
    console.error("❌ Error resetting database:", error);
    throw error;
  }
}

// Function to create auth user and profile
async function createUserWithAuth(userData: typeof users[0]) {
  try {
    // 1. Create auth user with signUp
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: userData.email,
      password: userData.password,
      options: {
        data: {
          full_name: userData.full_name,
        },
        emailRedirectTo: undefined, // Disable email confirmation for seeding
      },
    });

    if (authError) {
      // If user already exists in auth, try to get existing user
      if (authError.message.includes("already registered")) {
        console.log(`   ⚠️  Auth user already exists: ${userData.email}`);
        return null;
      }
      throw authError;
    }

    if (!authData.user) {
      throw new Error("No user returned from signUp");
    }

    // 2. Create profile in public.users
    const { error: profileError } = await supabase.from("users").insert({
      id: authData.user.id,
      email: userData.email,
      full_name: userData.full_name,
      phone: userData.phone,
      role: userData.role,
      is_active: userData.is_active,
    });

    if (profileError) {
      console.error(`   ❌ Error creating profile for ${userData.email}:`, profileError);
      return null;
    }

    return authData.user;
  } catch (error) {
    console.error(`   ❌ Error creating user ${userData.email}:`, error);
    return null;
  }
}

async function seedDatabase() {
  console.log("🌱 Starting database seeding...");
  console.log("📍 Supabase URL:", supabaseUrl);

  try {
    // 0. Reset database first
    await resetDatabase();

    // 1. Seed Users with Auth
    console.log("👥 Seeding users with authentication...");
    const createdUsers = [];
    
    for (const userData of users) {
      console.log(`   Creating user: ${userData.email}...`);
      const user = await createUserWithAuth(userData);
      if (user) {
        createdUsers.push(user);
        console.log(`   ✅ ${userData.email} (${userData.role})`);
      }
    }

    if (createdUsers.length === 0) {
      console.error("❌ No users were created. Stopping seeder.");
      return;
    }

    console.log(`✅ ${createdUsers.length} users seeded with authentication`);

    // 2. Seed Categories
    console.log("\n📦 Seeding categories...");
    const { data: categoryData, error: categoryError } = await supabase
      .from("categories")
      .insert(categories)
      .select();

    if (categoryError) {
      console.error("❌ Error seeding categories:", categoryError);
      return;
    }
    console.log(`✅ ${categoryData.length} categories seeded`);

    // 3. Seed Products with category_id
    console.log("\n👟 Seeding products...");
    const productsWithCategory = products.map((product, index) => ({
      ...product,
      category_id: categoryData[index % categoryData.length].id,
    }));

    const { data: productData, error: productError } = await supabase
      .from("products")
      .insert(productsWithCategory)
      .select();

    if (productError) {
      console.error("❌ Error seeding products:", productError);
      return;
    }
    console.log(`✅ ${productData.length} products seeded`);

    // 4. Seed Product Sizes
    console.log("\n📏 Seeding product sizes...");
    const productSizes = productData.flatMap((product) =>
      sizes.map((size) => ({
        product_id: product.id,
        size: size,
        stock: Math.floor(Math.random() * 50) + 10, // Random stock 10-60
      }))
    );

    const { data: sizeData, error: sizeError } = await supabase
      .from("product_sizes")
      .insert(productSizes)
      .select();

    if (sizeError) {
      console.error("❌ Error seeding product sizes:", sizeError);
      return;
    }
    console.log(`✅ ${sizeData.length} product sizes seeded`);

    // 4.5. Seed Product Colors
    console.log("\n🎨 Seeding product colors...");

    const allProductColors = [];

    for (const productColorSet of productColors) {
      // Find product by SKU
      const product = productData.find(p => p.sku === productColorSet.productSku);
      
      if (!product) {
        console.warn(`   ⚠️  Product not found for SKU: ${productColorSet.productSku}`);
        continue;
      }

      // Create colors for this product
      const colorsToInsert = productColorSet.colors.map(color => ({
        product_id: product.id,
        color_name: color.color_name,
        color_hex: color.color_hex,
        image_url: color.image_url,
        is_default: color.is_default,
        display_order: color.display_order,
        is_active: true,
      }));

      allProductColors.push(...colorsToInsert);
    }

    const { data: colorData, error: colorError } = await supabase
      .from("product_colors")
      .insert(allProductColors)
      .select();

    if (colorError) {
      console.error("❌ Error seeding product colors:", colorError);
      return;
    }

    console.log(`✅ ${colorData.length} product colors seeded`);

    // 5. Seed Payment Methods
    console.log("\n💳 Seeding payment methods...");
    const { data: paymentData, error: paymentError } = await supabase
      .from("payment_methods")
      .insert(paymentMethods)
      .select();

    if (paymentError) {
      console.error("❌ Error seeding payment methods:", paymentError);
      return;
    }
    console.log(`✅ ${paymentData.length} payment methods seeded`);

    console.log("\n🎉 Database seeding completed successfully!");
    console.log("\n📊 Summary:");
    console.log(`   - Users: ${createdUsers.length} (with auth)`);
    console.log(`   - Categories: ${categoryData.length}`);
    console.log(`   - Products: ${productData.length}`);
    console.log(`   - Product Colors: ${colorData.length}`);
    console.log(`   - Product Sizes: ${sizeData.length}`);
    console.log(`   - Payment Methods: ${paymentData.length}`);
    console.log("\n🔐 Login Credentials:");
    console.log("   👤 Admin:");
    console.log("      Email: admin@tokosepatu.com");
    console.log("      Password: admin123");
    console.log("\n   👤 Customers:");
    console.log("      Email: customer1@example.com | Password: customer123");
    console.log("      Email: customer2@example.com | Password: customer123");
    console.log("      Email: customer3@example.com | Password: customer123");
    console.log("\n✨ You can now login with these credentials!");
  } catch (error) {
    console.error("❌ Error during seeding:", error);
    process.exit(1);
  }
}

// Run the seeder
seedDatabase();