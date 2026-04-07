import { Request, Response } from "express";
import { migrationQueue } from "../queue/queue";

export async function enqueueHandler(req: Request, res: Response) {
    const body = req.body;

    // if (req.headers.authorization !== `Bearer ${process.env.INTERNAL_SECRET}`) {
    //     return res.status(401).json({ error: "Unauthorized" });
    // }

    if (!body?.projectRef) {
        return res.status(400).json({ error: "projectRef obrigatório" });
    }

    const jobId = `migrate__${body.projectRef}`;

    const job = await migrationQueue.add("migrate-tenant", body, {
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