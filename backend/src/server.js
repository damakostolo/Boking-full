import { createApp } from "./app.js";
import { config } from "./config.js";
import { prisma } from "./db/prisma.js";

const app = createApp();

const server = app.listen(config.port, () => {
  console.log(`Express API listening on http://localhost:${config.port}`);
});

async function shutdown(signal) {
  console.log(`${signal} received. Shutting down...`);
  server.close(async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
