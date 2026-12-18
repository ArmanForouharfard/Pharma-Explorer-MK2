
const { test, after } = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");
const express = require("express");

const { app, db, globalErrorHandler } = require("../server");

// Separate application for testing global error handling
const errorTestApp = express();

errorTestApp.get("/test-error", (req, res, next) => {
    next(new Error("Intentional test error"));
});

// Use the actual global error handler from server.js
errorTestApp.use(globalErrorHandler);

test("Global error handler should return standardized 500 response", async () => {
    const response = await request(errorTestApp).get("/test-error");

    assert.equal(response.status, 500);
    assert.equal(response.body.success, false);
    assert.equal(
        response.body.error.code,
        "INTERNAL_SERVER_ERROR"
    );
    assert.equal(
        response.body.error.message,
        "An unexpected server error occurred."
    );
});

test("GET /api/health should return database status", async () => {
    const response = await request(app).get("/api/health");

    assert.equal(response.status, 200);

    assert.equal(response.body.status, "success");
    assert.equal(
        response.body.message,
        "Pharma Explorer backend is connected to SQLite."
    );

    const records = response.body.records;

    const expectedTables = [
        "apis",
        "excipients",
        "pharma_grades",
        "modified_excipient_grades",
        "incompatibilities"
    ];

    for (const table of expectedTables) {
        assert.ok(
            Number.isInteger(records[table]),
            `Expected ${table} to have an integer record count`
        );

        assert.ok(
            records[table] >= 0,
            `Expected ${table} count to be non-negative`
        );
    }
});

test("Unknown API endpoint should return 404 NOT_FOUND", async () => {
    const response = await request(app).get("/api/unknown");

    assert.equal(response.status, 404);
    assert.equal(response.body.success, false);
    assert.equal(response.body.error.code, "NOT_FOUND");
});

test("Invalid JSON should return 400 BAD_REQUEST", async () => {
    const response = await request(app)
        .post("/api/health")
        .set("Content-Type", "application/json")
        .send('{"name":}');

    assert.equal(response.status, 400);
    assert.equal(response.body.success, false);
    assert.equal(response.body.error.code, "BAD_REQUEST");
});

test("Oversized JSON should return 413 PAYLOAD_TOO_LARGE", async () => {
    const largePayload = {
        content: "A".repeat(150 * 1024)
    };

    const response = await request(app)
        .post("/api/health")
        .set("Content-Type", "application/json")
        .send(largePayload);

    assert.equal(response.status, 413);
    assert.equal(response.body.success, false);
    assert.equal(response.body.error.code, "PAYLOAD_TOO_LARGE");
});

after(() => {
    db.close();
});
