import app from "./src/app.js";
import "dotenv/config";
import prisma from "./src/db/prisma.js";

const port = Number(process.env.PORT ?? 3000);

const start = async () => {
  try {
    await prisma.$connect();

    app.listen(port, () => {
      console.log(`Server is running on http://localhost:${port}`);
    });
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

start();
