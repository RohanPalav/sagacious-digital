import "dotenv/config";

import app from "./app.js";
import { prisma } from "./config/prisma.js";

const PORT = Number(process.env.PORT) || 5000;

async function startServer(): Promise<void> {
  try {
    await prisma.$connect();

    console.log("MySQL database connected successfully.");

    app.listen(PORT, () => {
      console.log("-----------------------------------------");
      console.log("  SAGACIOUS DIGITAL - BACKEND SERVER");
      console.log("-----------------------------------------");
      console.log(`  Server: http://localhost:${PORT}`);
      console.log(`  Health: http://localhost:${PORT}/api/health`);
      console.log("-----------------------------------------");
    });
  } catch (error) {
    console.error("Failed to start the backend:", error);

    await prisma.$disconnect();

    process.exit(1);
  }
}

async function shutdown(): Promise<void> {
  console.log("\nShutting down backend...");

  await prisma.$disconnect();

  process.exit(0);
}

process.on("SIGINT", () => {
  void shutdown();
});

process.on("SIGTERM", () => {
  void shutdown();
});

void startServer();
