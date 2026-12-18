const express = require("express");
const Database = require("better-sqlite3");
const path = require("path");

// Load environment variables
require("dotenv").config({
    path: path.join(__dirname, ".env")
});

// ========================================
// API RESPONSE HELPERS
// ========================================

function sendSuccess(res, data, meta = {}, statusCode = 200) {
    return res.status(statusCode).json({
        success: true,
        data,
        meta
    });
}

function sendError(res, statusCode, code, message) {
    return res.status(statusCode).json({
        success: false,
        error: {
            code,
            message
        }
    });
}

// ========================================
// EXPRESS CONFIGURATION
// ========================================

const app = express();

// Server configuration
const configuredPort = process.env.PORT;
const PORT = configuredPort
    ? Number(configuredPort)
    : 3000;

if (!Number.isInteger(PORT) || PORT < 1 || PORT > 65535) {
    throw new Error("Invalid PORT configuration.");
}

// Database configuration
const dbPath = path.resolve(
    __dirname,
    process.env.DB_PATH || "pharma.db"
);

const db = new Database(dbPath, {
    fileMustExist: true
});

// Enable foreign key enforcement
db.pragma("foreign_keys = ON");

// Serve the Pharma Explorer frontend
app.use(express.static(path.join(__dirname, "public")));
app.use(express.json({ limit: "100kb" }));

// Basic health-check endpoint
app.get("/api/health", (req, res) => {
    try {
        const counts = {
            apis: db.prepare("SELECT COUNT(*) AS total FROM apis").get().total,
            excipients: db.prepare("SELECT COUNT(*) AS total FROM excipients").get().total,
            pharma_grades: db.prepare("SELECT COUNT(*) AS total FROM pharma_grades").get().total,
            modified_excipient_grades: db.prepare("SELECT COUNT(*) AS total FROM modified_excipient_grades").get().total,
            incompatibilities: db.prepare("SELECT COUNT(*) AS total FROM incompatibilities").get().total
        };

        res.json({
            status: "success",
            message: "Pharma Explorer backend is connected to SQLite.",
            database: "pharma.db",
            records: counts
        });

    } catch (error) {
    console.error("Database query error:", error);

        return sendError(
            res,
            500,
            "INTERNAL_SERVER_ERROR",
            "Database health check failed."
        );
    }
});


// GET: Retrieve all APIs
app.get("/api/apis", (req, res) => {
    try {
        const apis = db.prepare("SELECT * FROM apis ORDER BY name").all();

        return sendSuccess(res, apis, {
            count: apis.length
        });

    } catch (error) {
        console.error("Error fetching APIs:", error);

        return sendError(
            res,
            500,
            "INTERNAL_SERVER_ERROR",
            "Failed to retrieve APIs."
        );
    }
});


// GET: Retrieve all Excipients
app.get("/api/excipients", (req, res) => {
    try {
        const records = db.prepare(
            "SELECT * FROM excipients ORDER BY name"
        ).all();

        return sendSuccess(res, records, {
            count: records.length
        });

    } catch (error) {
        console.error("Error fetching Excipients:", error);

        return sendError(
            res,
            500,
            "INTERNAL_SERVER_ERROR",
            "Failed to retrieve Excipients."
        );
    }
});


// GET: Retrieve all Pharma Grades
app.get("/api/grades", (req, res) => {
    try {
        const records = db.prepare(
            "SELECT * FROM pharma_grades ORDER BY sort_order"
        ).all();

        return sendSuccess(res, records, {
            count: records.length
        });

    } catch (error) {
        console.error("Error fetching Pharma Grades:", error);

        return sendError(
            res,
            500,
            "INTERNAL_SERVER_ERROR",
            "Failed to retrieve Pharma Grades."
        );
    }
});


// GET: Retrieve all Modified Excipient Grades
app.get("/api/modified-grades", (req, res) => {
    try {
        const records = db.prepare(
            "SELECT * FROM modified_excipient_grades ORDER BY sort_order"
        ).all();

        return sendSuccess(res, records, {
            count: records.length
        });

    } catch (error) {
        console.error("Error fetching Modified Grades:", error);

        return sendError(
            res,
            500,
            "INTERNAL_SERVER_ERROR",
            "Failed to retrieve Modified Grades."
        );
    }
});


// GET: Retrieve all Incompatibilities
app.get("/api/incompatibilities", (req, res) => {
    try {
        const records = db.prepare(
            "SELECT * FROM incompatibilities"
        ).all();

        return sendSuccess(res, records, {
            count: records.length
        });

    } catch (error) {
        console.error("Error fetching Incompatibilities:", error);

        return sendError(
            res,
            500,
            "INTERNAL_SERVER_ERROR",
            "Failed to retrieve Incompatibilities."
        );
    }
});


// ========================================
// API 404 HANDLER
// ========================================
app.use("/api", (req, res) => {
    return sendError(
        res,
        404,
        "NOT_FOUND",
        "API endpoint not found."
    );
});


// ========================================
// GLOBAL ERROR HANDLER
// ========================================


function globalErrorHandler(error, req, res, next) {
    console.error("Unexpected server error:", error);

    if (res.headersSent) {
        return next(error);
    }

    const statusCode =
        Number.isInteger(error.status) &&
        error.status >= 400 &&
        error.status < 500
            ? error.status
            : 500;

    if (statusCode === 400) {
        return sendError(
            res,
            400,
            "BAD_REQUEST",
            "Invalid request body."
        );
    }

    if (statusCode === 413) {
        return sendError(
            res,
            413,
            "PAYLOAD_TOO_LARGE",
            "Request body is too large."
        );
    }

    return sendError(
        res,
        statusCode,
        statusCode === 500 ? "INTERNAL_SERVER_ERROR" : "REQUEST_ERROR",
        statusCode === 500
            ? "An unexpected server error occurred."
            : "The request could not be processed."
    );
}
app.use(globalErrorHandler);



 // Start server only when this file is executed directly
if (require.main === module) {
    const server = app.listen(PORT, "127.0.0.1", () => {
        console.log("-----------------------------------");
        console.log("Pharma Explorer Backend");
        console.log("-----------------------------------");
        console.log(`Server running at http://localhost:${PORT}`);
        console.log(`Database connected: ${dbPath}`);
    });

    // Gracefully shut down the server and database
    function shutdown(signal) {
        console.log(`\n${signal} received. Shutting down...`);

        server.close((error) => {
            if (error) {
                console.error("Server shutdown error:", error);
                process.exitCode = 1;
            }

            if (db.open) {
                db.close();
                console.log("Database connection closed.");
            }
        });
    }

    process.once("SIGINT", () => shutdown("SIGINT"));
    process.once("SIGTERM", () => shutdown("SIGTERM"));
}

// Export application and database for automated testing
module.exports = { app, db, globalErrorHandler };
