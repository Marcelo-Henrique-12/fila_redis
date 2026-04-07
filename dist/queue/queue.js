"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.migrationQueue = void 0;
const bullmq_1 = require("bullmq");
const connection_1 = require("./connection");
exports.migrationQueue = new bullmq_1.Queue("migration-queue", {
    connection: connection_1.connection,
});
