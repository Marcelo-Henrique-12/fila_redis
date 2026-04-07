"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createServer = createServer;
const express_1 = __importDefault(require("express"));
const enqueue_1 = require("./api/enqueue");
const env_1 = require("./config/env");
function createServer() {
    const app = (0, express_1.default)();
    app.use(express_1.default.json());
    app.get("/health", (_, res) => {
        res.json({ ok: true });
    });
    app.post("/enqueue", enqueue_1.enqueueHandler);
    app.listen(env_1.env.port, () => {
        console.log(`🚀 Server rodando na porta ${env_1.env.port}`);
    });
}
