import { Queue } from "bullmq";
import { connection } from "./connection";

export const migrationQueue = new Queue("migration-queue", {
  connection,
});