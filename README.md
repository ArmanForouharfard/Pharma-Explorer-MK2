# Pharma Explorer

**Version:** 2.0.0  
**Project Type:** Pharmaceutical Information Management Web Application
**Name of the Developer:** Arman Forouharfard

[![Live Demo](https://img.shields.io/badge/Live-Demo-6636F7?style=for-the-badge&logo=githubpages&logoColor=white)](https://github.com/ArmanForouharfard/Pharma-Explorer-MK2/public/index.html)

## AI Tools and Development Assistance

Several AI-powered tools were used as development assistants during the design, prototyping, implementation, testing, and documentation of Pharma Explorer.

Each tool contributed to different stages of the project's development.

### 1. Base44
**Platform:** Base44

Base44 was used during the initial prototyping and development stages to create early versions of the application and establish parts of its initial structure.

### 2. Google Gemini
**Platform:** Google Gemini  
**Model Version:** Not specified

Google Gemini was used to assist with the design and development of the early versions of Pharma Explorer, including aspects of its initial application structure and user interface.

The exact model version could not be confirmed and is therefore not specified in this documentation.

### 3. ChatGPT
**Developer:** OpenAI  
**Model:** GPT-6  
**Assistant Name:** Nora

ChatGPT was used as a technical and educational development assistant throughout the project's implementation and finalization stages.

Its contributions included:

- Software architecture guidance and code review.
- Assistance with JavaScript and Node.js development.
- SQLite database design and management guidance.
- API implementation and error-handling review.
- Test planning and software quality assurance.
- Project structure and organization review.
- Technical documentation and installation guide preparation.

### Development Responsibility

These AI tools were used as supporting development assistants rather than replacements for the developer.

Final technical decisions, implementation, code execution, testing, result verification, and preparation of the final project version were carried out and reviewed by the developer.

### Summary

| Tool | Main Contribution |
|---|---|
| Base44 | Initial prototyping and application development |
| Google Gemini | Early design and development assistance |
| ChatGPT (GPT-6) | Technical guidance, implementation support, testing, and documentation |

## 1. Introduction

Pharma Explorer is a web-based application developed to organize, browse, and explore pharmaceutical information.

The application provides a centralized interface for accessing information about Active Pharmaceutical Ingredients (APIs), pharmaceutical excipients, pharmaceutical grades, modified excipient grades, and known API–excipient incompatibilities.

The project combines a web-based frontend with a Node.js backend and an SQLite database to provide structured access to pharmaceutical information.

## 2. Main Features

### Active Pharmaceutical Ingredients (APIs)
- Browse pharmaceutical active ingredients.
- Search and explore available ingredient information.
- Review classifications and associated pharmaceutical details.

### Excipients
- Browse pharmaceutical excipients.
- Explore excipient categories and available information.
- Review dosage forms and related details.

### Pharmaceutical Grades
- Browse pharmaceutical grades.
- Review grade descriptions, purity information, applications, and examples of associated APIs.
- Access available Persian-language descriptions.

### Additional Information
- Explore modified excipient grades.
- Review recorded API–excipient incompatibilities.
- Navigate between related pharmaceutical information.
- Use search and filtering functionality to find records.

## Screenshots

### API Explorer — Light Mode
![API Explorer Light Mode](Screenshots/shot%201%20white%20mode%20(API%20page).png)

### API Explorer — Dark Mode
![API Explorer Dark Mode](Screenshots/shot%202%20Dark%20mode%20(API%20page).png)

### Excipient Explorer — Dark Mode
![Excipient Explorer](Screenshots/shot%203%20Dark%20mode%20(Excipient%20page).png)

### Pharmaceutical Grades — Dark Mode
![Pharmaceutical Grades](Screenshots/shot%204%20Dark%20mode%20(Grade%20page).png)

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Frontend structure |
| CSS3 | Styling and responsive layout |
| JavaScript | Frontend functionality |
| Node.js | Backend runtime |
| Express.js 5 | Web server and API routing |
| SQLite | Relational database |
| better-sqlite3 | SQLite database integration |
| csv-parse | CSV data processing |
| dotenv | Environment configuration |
| Supertest | API testing |

## 4. Project Architecture

Pharma Explorer follows a client-server architecture.

- **Frontend:** Provides the user interface and application interactions.
- **Backend:** Handles HTTP requests, serves frontend files, and provides database-backed API endpoints.
- **Database:** Stores pharmaceutical records and their relationships.
- **Testing:** Includes automated API tests using Node.js's built-in test runner and Supertest.

## 5. Database Overview

The application database contains five principal data tables:

| Table | Description | Current Records |
|---|---|---:|
| `apis` | Active pharmaceutical ingredients | 58 |
| `excipients` | Pharmaceutical excipients | 59 |
| `pharma_grades` | Pharmaceutical grades | 40 |
| `modified_excipient_grades` | Modified excipient grades | 176 |
| `incompatibilities` | Recorded API–excipient incompatibilities | 5 |

The database also contains a `test` table, which is not part of the five principal application datasets.

For further information, see [DATABASE.md](DATABASE.md).

## 6. Installation and Execution

### Requirements

- Node.js
- npm
- The Pharma Explorer project files
- The supplied SQLite database (`pharma.db`)

### Installation

Open a terminal in the project directory and install the dependencies:

```bash
npm ci
```

### Environment Configuration

The application supports the following environment variables:

| Variable | Description |
|---|---|
| `PORT` | Server port; defaults to 3000 |
| `DB_PATH` | SQLite database path; defaults to `pharma.db` |

The application reads configuration from a `.env` file when present.

### Running the Application

Start the server:

```bash
node server.js
```

By default, the application listens on:

```text
http://localhost:3000
```

Open the address in a web browser to access Pharma Explorer.

For detailed instructions, see [INSTALLATION.md](INSTALLATION.md).

## 7. API Overview

The backend provides the following GET endpoints:

| Endpoint | Description |
|---|---|
| `/api/health` | Checks database availability and table status |
| `/api/excipients` | Retrieves excipient records |
| `/api/grades` | Retrieves pharmaceutical grade records |
| `/api/modified-grades` | Retrieves modified excipient grade records |
| `/api/incompatibilities` | Retrieves recorded incompatibility information |

The backend also includes error handling for invalid API requests, malformed JSON, and oversized request payloads.

For detailed endpoint documentation, see [API.md](API.md).

## 8. Testing

The project uses Node.js's built-in test runner.

Run the automated tests with:

```bash
npm test
```

The automated test suite covers API health checks and selected error-handling scenarios.

Additional manual testing has been performed to evaluate application functionality, navigation, search, filtering, database availability, and frontend fallback behavior.

See [TESTING.md](TESTING.md) for further details.

## 9. Project Structure

```text
Pharma Explorer/
│
├── data/
│
├── incompatibilities-review/
│
├── modified-grades-review/
│
├── public/
│   ├── css/
│   ├── js/
│   └── index.html
│
├── src/
│   ├── config/
│   ├── middleware/
│   ├── routes/
│   └── utils/
│
├── tests/
│   └── api.test.js
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
├── pharma.db
│
├── INSTALLATION.md
├── DATABASE.md
├── API.md
└── TESTING.md
```

The project also includes CSV exports and review files used for data organization and reference.

## 10. Project Scope and Limitations

Pharma Explorer is an educational and informational software project.

The information presented by the application is intended to support pharmaceutical data exploration and organization. It should not be considered a substitute for official pharmacopeial documentation, manufacturer specifications, professional pharmaceutical judgment, or clinical guidance.

The completeness and scientific accuracy of individual records depend on the underlying data sources and subsequent validation.

## 11. Version Information

**Project:** Pharma Explorer  
**Version:** 1.0.0  
**Backend:** Node.js and Express.js  
**Database:** SQLite  
**License:** ISC (as specified in package.json)

---

*Pharma Explorer — Pharmaceutical Information Exploration and Organization*
