"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.worker = void 0;
const bullmq_1 = require("bullmq");
const connection_1 = require("../queue/connection");
const env_1 = require("../config/env");
exports.worker = new bullmq_1.Worker("migration-queue", async (job) => {
    console.log("🚀 Processando job:", job.id);
    console.log("Dados do job:", job.data);
    const runMigrationUrl = env_1.env.runMigrationUrl;
    console.log("URL de migração:", runMigrationUrl);
    console.log("Segredo interno:", env_1.env.internalSecret ? "✅ Presente" : "❌ Ausente");
    try {
        const response = await fetch(env_1.env.runMigrationUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${env_1.env.internalSecret}`,
            },
            body: JSON.stringify(job.data),
        });
        const text = await response.text();
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${text}`);
        }
        console.log("✅ Job finalizado:", job.id);
    }
    catch (err) {
        console.error("❌ Erro no job:", err.message);
        throw err;
    }
}, {
    connection: connection_1.connection,
    concurrency: 5,
});
exports.worker.on("completed", (job) => {
    console.log("✅ COMPLETED:", job.id);
});
exports.worker.on("failed", (job, err) => {
    console.log("❌ FAILED:", job?.id, err.message);
});
