# Testing and Quality Assurance

**Project:** Pharma Explorer  
**Version:** 1.0.0

## 1. Introduction

This document describes the testing and quality assurance procedures performed during the development and finalization of Pharma Explorer.

Testing was conducted to evaluate the functionality of the application, verify communication between the frontend and backend, examine database connectivity, and review error-handling behavior.

Both automated and manual testing methods were used.

## 2. Testing Environment

The project was developed and tested using the following environment:

| Component | Version / Technology |
|---|---|
| Operating System | Windows 10 |
| Node.js | v24.18.0 |
| Express.js | 5.3.0 |
| better-sqlite3 | 13.0.3 |
| SQLite | SQLite database engine |
| Supertest | 7.3.2 |
| Test Runner | Node.js built-in test runner |
| Browser | Google Chrome |

## 3. Automated Testing

Automated tests are implemented in:

```text
tests/api.test.js
```

The project uses the built-in Node.js test runner and Supertest for HTTP-level testing.

To execute the tests:

```bash
npm test
```

This command runs:

```bash
node --test
```

### 3.1. Global Error Handler Test

**Purpose:** Verifies that unexpected server errors produce a standardized HTTP 500 response.

The test checks:
- HTTP status code.
- Success flag.
- Error code.
- Error message.

Expected result:

```text
500 Internal Server Error
```

### 3.2. Database Health Check Test

**Purpose:** Verifies that the `/api/health` endpoint can retrieve database status and record counts.

The test checks:
- HTTP status code.
- Response status.
- Response message.
- Availability of record counts for all five principal tables.
- Valid non-negative integer counts.

### 3.3. Invalid JSON Test

**Purpose:** Verifies that malformed JSON request bodies are handled correctly.

The test sends an invalid JSON payload to an isolated Express test application.

Expected result:

```text
400 Bad Request
```

Expected error code:

```text
BAD_REQUEST
```

### 3.4. Oversized JSON Test

**Purpose:** Verifies that oversized JSON request bodies are rejected.

The test sends a payload larger than the configured request body limit to an isolated Express test application.

Expected result:

```text
413 Payload Too Large
```

Expected error code:

```text
PAYLOAD_TOO_LARGE
```

## 4. Automated Test Results

The automated test suite was executed successfully.

| Test | Result |
|---|---|
| Global error handler | Passed |
| Database health check | Passed |
| Invalid JSON handling | Passed |
| Oversized JSON handling | Passed |

**Total:** 4 tests  
**Passed:** 4  
**Failed:** 0

The malformed JSON and oversized payload tests use separate test applications to evaluate the corresponding error-handling behavior.

## 5. Manual Functional Testing

Manual testing was performed through the application interface using a web browser.

The following areas were evaluated:

| Test Area | Description | Result |
|---|---|---|
| Application loading | Verify that the application opens correctly | Passed |
| API section | Review the active pharmaceutical ingredient interface | Passed |
| Excipient section | Review the excipient interface | Passed |
| Grades section | Review the pharmaceutical grades interface | Passed |
| Search | Check search functionality | Passed |
| Category filtering | Check filtering functionality | Passed |
| Detail views | Open and inspect record details | Passed |
| Navigation | Check internal navigation and URL hash behavior | Passed |
| Theme switching | Check light and dark appearance | Passed |
| Empty search | Check application behavior when no search term is entered | Passed |
| Responsive layout | Review the interface at different screen sizes | Passed |
| Browser console | Review for relevant frontend errors | Passed |

## 6. Database Verification

Database checks were performed to verify that the database structure and stored records were consistent with the project requirements.

The following items were checked:

- Availability of the five principal application tables.
- Database record counts.
- Primary key constraints.
- UNIQUE constraints and indexes.
- Declared foreign key relationships.
- SQLite database integrity.
- Foreign key consistency.

### Verified Record Counts

| Table | Records |
|---|---:|
| apis | 58 |
| excipients | 59 |
| pharma_grades | 40 |
| modified_excipient_grades | 176 |
| incompatibilities | 5 |

These counts correspond to the database version reviewed during finalization.

## 7. API Connection Failure and Recovery Test

A manual test was conducted to evaluate frontend behavior when API requests could not reach the backend.

### Procedure

1. Open the application in Google Chrome.
2. Open Chrome Developer Tools.
3. Navigate to the Network request conditions settings.
4. Configure request blocking for:

```text
*://localhost:3000/api/*
```

5. Reload the application.
6. Observe the frontend behavior.

### Expected and Observed Behavior

The application remained accessible and displayed the warning:

```text
Database connection unavailable. Showing built-in data.
```

The frontend used its available built-in fallback data rather than becoming completely inaccessible.

### Recovery Test

After disabling the request-blocking rule and reloading the application:

- API communication was restored.
- The normal database-backed behavior returned.
- The warning message disappeared.

**Result:** Passed.

This test evaluated frontend fallback behavior and recovery after API requests were restored.

## 8. Database Startup Failure Test

A separate test was performed to verify how the backend behaves when the configured database file cannot be opened.

### Procedure

The following command was used in PowerShell:

```powershell
$env:DB_PATH="__phase7_missing_test__.db"
node server.js
```

The server was unable to open the specified database file and reported an SQLite `SQLITE_CANTOPEN` error.

After the test, the temporary environment variable was removed:

```powershell
Remove-Item Env:DB_PATH
```

The server was then started again using its normal database configuration.

**Result:** The missing-database startup condition was reproduced, and normal startup was restored after removing the temporary setting.

This test evaluated database startup failure rather than a database connection being interrupted while the application was already running.

## 9. Known Limitations of Testing

Although the application passed its defined automated and manual tests, the testing process does not establish that every possible failure condition has been evaluated.

The following areas remain outside the scope of the completed test suite:

- Exhaustive testing of all possible database failures.
- Security and penetration testing.
- High-load and performance testing.
- Comprehensive scientific validation of pharmaceutical records.
- Automated end-to-end testing of every frontend interaction.
- Testing on every operating system and browser combination.

The automated tests focus primarily on selected backend and error-handling scenarios.

## 10. Final Testing Summary

The testing and quality assurance process evaluated the principal application features, database connectivity, API health, selected error-handling scenarios, frontend fallback behavior, and recovery after API communication was restored.

The automated test suite completed with four successful tests and no failures.

Manual testing also confirmed that the principal application sections and their core interactions were functioning as expected during the review.

The results support the readiness of the reviewed project version for its intended educational demonstration and submission, subject to the remaining final delivery checks.

---

*Pharma Explorer — Testing and Quality Assurance Report*