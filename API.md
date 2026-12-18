# API Documentation

**Project:** Pharma Explorer  
**Backend:** Node.js and Express.js  
**Database:** SQLite

## 1. Overview

Pharma Explorer uses a REST-style API to provide access to pharmaceutical information stored in its SQLite database.

The backend is implemented using Express.js and provides HTTP GET endpoints for retrieving database information.

All API responses use JSON format.

## 2. Base URL

When running locally with the default configuration:

```text
http://localhost:3000
```

The API base path is:

```text
/api
```

## 3. Available Endpoints

The current backend exposes the following five GET endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Checks backend and database status |
| GET | `/api/excipients` | Retrieves excipient records |
| GET | `/api/grades` | Retrieves pharmaceutical grade records |
| GET | `/api/modified-grades` | Retrieves modified excipient grade records |
| GET | `/api/incompatibilities` | Retrieves incompatibility records |

## 4. Endpoint Details

### 4.1. GET /api/health

**Purpose:** Checks whether the backend can communicate with the SQLite database.

**Request:**

```http
GET /api/health
```

**Successful response:**

HTTP Status: `200 OK`

```json
{
  "status": "success",
  "message": "Pharma Explorer backend is connected to SQLite.",
  "database": "pharma.db",
  "records": {
    "apis": 58,
    "excipients": 59,
    "pharma_grades": 40,
    "modified_excipient_grades": 176,
    "incompatibilities": 5
  }
}
```

The record counts above represent the verified project database snapshot and may change if the database is updated.

If a database query fails, the endpoint returns an HTTP 500 error.

### 4.2. GET /api/excipients

**Purpose:** Retrieves pharmaceutical excipient records.

**Request:**

```http
GET /api/excipients
```

The endpoint retrieves the records from the `excipients` table, ordered by name.

**Successful response structure:**

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "code": "EXAMPLE",
      "name": "Example Excipient"
    }
  ],
  "meta": {
    "count": 59
  }
}
```

The example record is illustrative. Actual response objects contain the fields stored in the database.

### 4.3. GET /api/grades

**Purpose:** Retrieves pharmaceutical grade information.

**Request:**

```http
GET /api/grades
```

The endpoint retrieves records from `pharma_grades`, ordered by `sort_order`.

**Successful response structure:**

```json
{
  "success": true,
  "data": [],
  "meta": {
    "count": 40
  }
}
```

The `data` array contains the pharmaceutical grade records.

### 4.4. GET /api/modified-grades

**Purpose:** Retrieves modified excipient grade records.

**Request:**

```http
GET /api/modified-grades
```

The endpoint retrieves records from `modified_excipient_grades`, ordered by `sort_order`.

**Successful response structure:**

```json
{
  "success": true,
  "data": [],
  "meta": {
    "count": 176
  }
}
```

### 4.5. GET /api/incompatibilities

**Purpose:** Retrieves recorded API–excipient incompatibility information.

**Request:**

```http
GET /api/incompatibilities
```

The endpoint retrieves records from the `incompatibilities` table.

**Successful response structure:**

```json
{
  "success": true,
  "data": [],
  "meta": {
    "count": 5
  }
}
```

Each record contains the associated API code, excipient code, and recorded reason, along with its other stored fields.

## 5. Standard API Response Structures

The data retrieval endpoints use a standardized success response:

```json
{
  "success": true,
  "data": [],
  "meta": {
    "count": 0
  }
}
```

The `data` property contains the returned records.

The `meta` property contains additional response information, including the number of returned records.

The health endpoint uses its own response structure containing `status`, `message`, `database`, and `records`.

## 6. Error Handling

The backend includes error handling for database failures, unknown API endpoints, invalid request bodies, and oversized JSON payloads.

### 6.1. Internal Server Error

HTTP Status: `500 Internal Server Error`

Example:

```json
{
  "success": false,
  "error": {
    "code": "INTERNAL_SERVER_ERROR",
    "message": "An unexpected server error occurred."
  }
}
```

### 6.2. Invalid Request Body

HTTP Status: `400 Bad Request`

```json
{
  "success": false,
  "error": {
    "code": "BAD_REQUEST",
    "message": "Invalid request body."
  }
}
```

### 6.3. Payload Too Large

HTTP Status: `413 Payload Too Large`

```json
{
  "success": false,
  "error": {
    "code": "PAYLOAD_TOO_LARGE",
    "message": "Request body is too large."
  }
}
```

The Express JSON middleware has a request body limit of 100 KB.

### 6.4. Unknown API Endpoint

HTTP Status: `404 Not Found`

```json
{
  "success": false,
  "error": {
    "code": "NOT_FOUND",
    "message": "API endpoint not found."
  }
}
```

## 7. Testing API Endpoints

The health endpoint can be tested directly through a browser:

```text
http://localhost:3000/api/health
```

Other GET endpoints can be tested using a browser, Postman, or another HTTP client.

Example using PowerShell:

```powershell
Invoke-RestMethod http://localhost:3000/api/excipients
```

## 8. API Scope

The current backend primarily provides read access to the stored pharmaceutical information through GET requests.

The documented API does not provide public create, update, or delete endpoints.

---

*Pharma Explorer — API Documentation*