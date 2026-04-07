import IORedis from "ioredis";
import { env } from "../config/env";

export const connection = new IORedis(env.redisUrl, {
  maxRetriesPerRequest: null,
});