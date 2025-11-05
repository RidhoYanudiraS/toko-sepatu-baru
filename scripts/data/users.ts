// data/users.ts
// User data with passwords for auto auth creation
export const users = [
  {
    email: "admin@tokosepatu.com",
    password: "admin123", // Default password
    full_name: "Admin Toko Sepatu",
    phone: "6282247255697",
    role: "admin" as const,
    is_active: true,
  },
  {
    email: "customer1@example.com",
    password: "customer123",
    full_name: "Budi Santoso",
    phone: "6281234567891",
    role: "customer" as const,
    is_active: true,
  },
  {
    email: "customer2@example.com",
    password: "customer123",
    full_name: "Siti Aminah",
    phone: "6281234567892",
    role: "customer" as const,
    is_active: true,
  },
  {
    email: "customer3@example.com",
    password: "customer123",
    full_name: "Andi Wijaya",
    phone: "6281234567893",
    role: "customer" as const,
    is_active: true,
  },
];