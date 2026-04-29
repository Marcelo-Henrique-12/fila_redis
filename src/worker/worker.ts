import { Worker } from "bullmq";
import { connection } from "../queue/connection";
import { env } from "../config/env";

export const worker = new Worker(
  "migration-queue",
  async (job) => {
    console.log("🚀 Processando job:", job.id);
    console.log("Dados do job:", job.data);

    const runMigrationUrl = env.runMigrationUrl;
    console.log("URL de migração:", runMigrationUrl);
    console.log("Segredo interno:", env.internalSecret ? "✅ Presente" : "❌ Ausente");
    console.log("segredo interno:", env.internalSecret);
    try {
      const response = await fetch(env.runMigrationUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${env.internalSecret}`,
        },
        body: JSON.stringify(job.data),
      });

      const text = await response.text();

      if (!response.ok) {
        console.error("❌ Erro na resposta da API:", text);
        throw new Error(`HTTP ${response.status}: ${text}`);
      }

      console.log("✅ Job finalizado:", job.id);
    } catch (err: any) {
      console.error("❌ Erro no job:", err.message);
      throw err;
    }
  },
  {
    connection,
    concurrency: 5,
  }
);

worker.on("completed", (job) => {
  console.log("✅ COMPLETED:", job.id);
});

worker.on("failed", (job, err) => {
  console.log("❌ FAILED:", job?.id, err.message);
});