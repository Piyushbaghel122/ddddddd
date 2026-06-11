import { Redis } from "ioredis";

let redisClient: Redis | null = null;

export async function redisDB() {
  if (!process.env.REDIS_URL) {
    return null;
  }

  if (!redisClient) {
    redisClient = new Redis(process.env.REDIS_URL, {
      lazyConnect: true,
      maxRetriesPerRequest: 1,
    });

    redisClient.on("connect", () => {
      console.log("Connected to Redis");
    });

    redisClient.on("error", (error: Error) => {
      console.error("Redis connection error:", error.message);
    });

    redisClient.on("close", () => {
      console.log("Redis connection closed");
    });
  }

  if (redisClient.status === "wait") {
    await redisClient.connect();
  }

  return redisClient;
}

export function getRedisClient() {
  return redisClient?.status === "ready" ? redisClient : null;
}
