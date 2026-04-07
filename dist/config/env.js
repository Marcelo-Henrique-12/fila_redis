"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.env = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const rootEnvPath = path_1.default.resolve(process.cwd(), ".env");
const srcEnvPath = path_1.default.resolve(process.cwd(), "src", ".env");
const envPath = fs_1.default.existsSync(rootEnvPath) ? rootEnvPath : srcEnvPath;
dotenv_1.default.config({ path: envPath });
exports.env = {
    port: Number(process.env.PORT || 3001),
    redisUrl: process.env.REDIS_URL,
    runMigrationUrl: process.env.RUN_MIGRATION_URL,
    internalSecret: process.env.INTERNAL_SECRET,
};
