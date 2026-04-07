import dotenv from "dotenv";
import fs from "fs";
import path from "path";

const rootEnvPath = path.resolve(process.cwd(), ".env");
const srcEnvPath = path.resolve(process.cwd(), "src", ".env");
const envPath = fs.existsSync(rootEnvPath) ? rootEnvPath : srcEnvPath;

dotenv.config({ path: envPath });

export const env = {
  port: Number(process.env.PORT || 3001),
  redisUrl: process.env.REDIS_URL!,
  runMigrationUrl: process.env.RUN_MIGRATION_URL!,
  internalSecret: process.env.INTERNAL_SECRET!,
};