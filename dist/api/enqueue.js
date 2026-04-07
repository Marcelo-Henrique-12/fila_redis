"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.enqueueHandler = enqueueHandler;
const queue_1 = require("../queue/queue");
async function enqueueHandler(req, res) {
    const body = req.body;
    // if (req.headers.authorization !== `Bearer ${process.env.INTERNAL_SECRET}`) {
    //     return res.status(401).json({ error: "Unauthorized" });
    // }
    if (!body?.projectRef) {
        return res.status(400).json({ error: "projectRef obrigatório" });
    }
    const jobId = `migrate__${body.projectRef}`;
    const job = await queue_1.migrationQueue.add("migrate-tenant", body, {
        jobId,
        attempts: 3,
        backoff: {
            type: "exponential",
            delay: 5000,
        },
    });
    res.json({
        success: true,
        jobId: job.id,
    });
}
