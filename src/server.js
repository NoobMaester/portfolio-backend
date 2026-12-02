import app from './app.js';
import env from "./config/env.js";
import prisma from "./config/prisma.js";


try {
  await prisma.$connect();
  console.log("PostgreSQL connected through Prisma");

  app.listen(env.PORT, () => {
    console.log(`Server running on http://localhost:${env.PORT}`);
  });
} catch (error) {
  console.error("Failed to connect to the database:", error);
  process.exit(1);
}