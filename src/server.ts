import express from "express";
import { enqueueHandler } from "./api/enqueue";
import { env } from "./config/env";

export function createServer() {
  const app = express();

  app.use(express.json());

  app.get("/health", (_, res) => {
    res.json({ ok: true });
  });

  app.post("/enqueue", enqueueHandler);

  app.listen(env.port, () => {
    console.log(`🚀 Server rodando na porta ${env.port}`);
  });
}