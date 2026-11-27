const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");
const prisma = new PrismaClient();

async function main() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) throw new Error("Set ADMIN_EMAIL and ADMIN_PASSWORD in .env first");

  await prisma.admin.upsert({
    where: { email: email.toLowerCase() },
    update: { passwordHash: await bcrypt.hash(password, 12) },
    create: { email: email.toLowerCase(), passwordHash: await bcrypt.hash(password, 12) },
  });

  // Demo services: names only. Owner must replace descriptions and add confirmed prices.
  const demo = [
    { name: "Hair Extensions", slug: "hair-extensions" },
    { name: "Hair Colouring", slug: "hair-colouring" },
    { name: "Bridal Styling", slug: "bridal-styling" },
    { name: "Hair Treatments", slug: "hair-treatments" },
  ];
  for (const s of demo) {
    await prisma.service.upsert({
      where: { slug: s.slug },
      update: {},
      create: { ...s, description: "[Placeholder - owner to add description]", price: null },
    });
  }
  console.log("Seed complete. Admin:", email);
}

main().catch(console.error).finally(() => prisma.$disconnect());
