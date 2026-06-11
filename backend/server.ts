import "dotenv/config";
import http from "node:http";
import app from "./src/app.js";
import { conntionDB } from "./src/db/db.js";
import { redisDB } from "./src/db/redis.js";

const PORT = Number(process.env.PORT) || 5000;
const server = http.createServer(app);

async function startServer() {
  try {
    await conntionDB();

    if (process.env.REDIS_URL) {
      await redisDB();
    } else {
      console.log("Redis skipped: REDIS_URL is not configured");
    }

    server.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
}

void startServer();
