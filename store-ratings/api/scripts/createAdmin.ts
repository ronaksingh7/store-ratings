import { prisma } from "../src/prisma";
import bcrypt from "bcrypt";

async function main() {
  const existing = await prisma.user.findUnique({
    where: { email: "admin@example.com" },
  });

  if (existing) {
    console.log("Admin already exists:", existing.email);
    return;
  }

  const hashed = await bcrypt.hash("Admin@123", 10);

  const admin = await prisma.user.create({
    data: {
      name: "Super Admin With Long Name",
      email: "admin@example.com",
      address: "Admin HQ",
      passwordHash: hashed,
      role: "ADMIN",
    },
  });

  console.log("Admin created:", admin.email);
}

main()
  .catch((e) => console.error(e))
  .finally(() => prisma.$disconnect());
