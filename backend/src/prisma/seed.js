const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcrypt");

const prisma = new PrismaClient();

async function main() {
  const adminEmail = "admin@storerating.com";
  const existingAdmin = await prisma.user.findUnique({
    where: { email: adminEmail },
  });

  if (!existingAdmin) {
    await prisma.user.create({
      data: {
        name: "System Administrator Account",
        email: adminEmail,
        address: "123 Admin Street, Platform City, 10001",
        password: await bcrypt.hash("Admin@123", 10),
        role: "ADMIN",
      },
    });
    console.log("Admin user created:", adminEmail, "/ Admin@123");
  } else {
    console.log("Admin user already exists");
  }

  const ownerEmail = "owner@storerating.com";
  let owner = await prisma.user.findUnique({ where: { email: ownerEmail } });

  if (!owner) {
    owner = await prisma.user.create({
      data: {
        name: "Sample Store Owner Account",
        email: ownerEmail,
        address: "456 Commerce Road, Retail Town, 20002",
        password: await bcrypt.hash("Owner@123", 10),
        role: "OWNER",
      },
    });
    console.log("Owner user created:", ownerEmail, "/ Owner@123");
  }

  const storeName = "Downtown Coffee House";
  const existingStore = await prisma.store.findFirst({
    where: { name: storeName },
  });

  if (!existingStore && owner) {
    await prisma.store.create({
      data: {
        name: storeName,
        email: "contact@downtowncoffee.com",
        address: "789 Main Boulevard, Downtown, 30003",
        ownerId: owner.id,
      },
    });
    console.log("Sample store created");
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
