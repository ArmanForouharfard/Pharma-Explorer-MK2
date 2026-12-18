# Installation and Execution Guide

**Project:** Pharma Explorer  
**Version:** 1.0.0

## 1. Overview

This document explains how to install, configure, and run Pharma Explorer on a local computer.

Pharma Explorer is a web-based application built with Node.js, Express.js, JavaScript, and SQLite.

The backend serves the frontend application and provides API endpoints for retrieving pharmaceutical information from the SQLite database.

## 2. System Requirements

The following software is required:

| Requirement | Description |
|---|---|
| Operating System | Windows, Linux, or macOS |
| Node.js | Node.js runtime |
| npm | Node.js package manager |
| Web Browser | Chrome, Firefox, Edge, or another modern browser |
| SQLite Database | Supplied `pharma.db` file |

The project was developed and tested using Node.js v24.18.0.

## 3. Project Files

Before installation, ensure that the project directory contains the following essential files and folders:

- `server.js`
- `package.json`
- `package-lock.json`
- `pharma.db`
- `.env` (if environment configuration is required)
- `public/`
- `src/`
- `tests/`

The supplied SQLite database must be present because the server is configured to open an existing database file rather than create a new empty database automatically.

## 4. Installing Dependencies

Open PowerShell, Command Prompt, or another terminal in the project directory.

Install the dependencies using:

```bash
npm ci
```

This command installs the exact dependency versions recorded in `package-lock.json`.

The main dependencies include:

| Package | Purpose |
|---|---|
| express | Backend web framework |
| better-sqlite3 | SQLite database integration |
| csv-parse | CSV data processing |
| dotenv | Environment variable configuration |
| supertest | Automated API testing |

## 5. Environment Configuration

Pharma Explorer uses environment variables for server and database configuration.

The application supports the following variables:

| Variable | Default Value | Description |
|---|---|---|
| PORT | 3000 | Port used by the local server |
| DB_PATH | pharma.db | SQLite database file path |

A typical local `.env` configuration is:

```env
PORT=3000
DB_PATH=./pharma.db
```

The application loads this file from the project directory.

The database path is resolved relative to the project directory when a relative path is provided.

**Important:** Do not distribute sensitive credentials or private environment settings in a public project archive.

## 6. Starting the Application

After installing the dependencies and confirming that `pharma.db` is present, execute:

```bash
node server.js
```

When the server starts successfully, it displays information about the application and database connection.

By default, the application is available at:

```text
http://localhost:3000
```

Open this address in a web browser to access Pharma Explorer.

The server listens on the local loopback interface (`127.0.0.1`), so the default configuration is intended for local access.

## 7. Verifying the Installation

To verify that the backend and database are connected, open:

```text
http://localhost:3000/api/health
```

A successful response indicates that the backend can query the five principal database tables and retrieve their record counts.

The health endpoint provides information about:

- API records
- Excipient records
- Pharmaceutical grade records
- Modified excipient grade records
- Incompatibility records

## 8. Running Automated Tests

To execute the automated test suite, use:

```bash
npm test
```

The command runs:

```bash
node --test
```

The tests cover the database health endpoint and selected error-handling scenarios.

See `TESTING.md` for the testing procedures and results.

## 9. Stopping the Application

To stop the server, press:

```text
Ctrl + C
```

The server includes graceful shutdown handling to close the HTTP server and database connection.

## 10. Troubleshooting

### Database file not found

Check that `pharma.db` exists in the project directory.

Also verify the `DB_PATH` setting in `.env`.

The server requires an existing database file.

### Port configuration error

Ensure that the selected port is an integer between 1 and 65535.

If port 3000 is already in use, configure another available port through `.env`.

### Dependencies are missing

Run:

```bash
npm ci
```

### Application does not load

Check that the server is running and open the correct local address:

```text
http://localhost:3000
```

Also check the terminal for server errors.

## 11. Additional Documentation

For more information, refer to:

- `README.md` — Project overview and features.
- `DATABASE.md` — Database structure and relationships.
- `API.md` — Backend API documentation.
- `TESTING.md` — Testing procedures and results.

---

*Pharma Explorer — Installation and Execution Guide*