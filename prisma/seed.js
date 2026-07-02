import prisma from "../src/db/prisma.js";

const users = [
  { name: "John Doe", email: "john.doe@example.com" },
  { name: "Jane Smith", email: "jane.smith@example.com" },
  { name: "Alice Johnson", email: "alice.johnson@example.com" },
  { name: "Bob Brown", email: "bob.brown@example.com" },
  { name: "Charlie Davis", email: "charlie.davis@example.com" },
];

const main = async () => {
  await prisma.user.deleteMany();
  await prisma.user.createMany({ data: users });
};

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
