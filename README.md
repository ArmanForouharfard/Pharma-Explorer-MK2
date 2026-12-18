# 💊 Pharma Explorer

<p align="center">
  <strong>Explore. Organize. Understand Pharmaceutical Information.</strong><br>
  An educational pharmaceutical information explorer built with Node.js, Express, and SQLite.
</p>

<p align="center">
  <a href="https://armanforouharfard.github.io/Pharma-Explorer-MK2/index.html"><img src="https://img.shields.io/badge/🚀_Live_Demo-Open-6636F7?style=for-the-badge" alt="Live Demo"></a>
  <img src="https://img.shields.io/badge/Version-2.0.0-2563EB?style=for-the-badge" alt="Version 2.0.0">
  <img src="https://img.shields.io/badge/Project-Educational-0D9488?style=for-the-badge" alt="Educational Project">
  <img src="https://img.shields.io/badge/Data-Under_Review-D97706?style=for-the-badge" alt="Data Under Review">
</p>

**Version:** 2.0.0  
**Project Type:** Pharmaceutical Information Management Web Application  
**Developer:** Arman Forouharfard

[![Live Demo](https://img.shields.io/badge/Live-Demo-6636F7?style=for-the-badge&logo=githubpages&logoColor=white)](https://armanforouharfard.github.io/Pharma-Explorer-MK2/)

Pharma Explorer is an educational web application for browsing and exploring structured pharmaceutical information, including active pharmaceutical ingredients (APIs), excipients, pharmaceutical grades, modified excipient grades, and recorded API–excipient incompatibilities.

The repository contains the full Node.js/Express application as well as a standalone HTML demo. The standalone demo is intended as a quick, static preview; it does not connect to the Express API or SQLite database.

## Live Demo

The GitHub Pages demo uses the standalone `index.html` in the repository root. It provides an interactive preview with data embedded in the HTML file.

**Note:** The standalone demo is separate from the full application. To run the database-backed version and use its API endpoints, follow the local installation instructions below.

## ✨ Main Features

### Active Pharmaceutical Ingredients (APIs)
- Browse and search active pharmaceutical ingredients.
- Explore available ingredient information, classifications, and related pharmaceutical details.

### Excipients
- Browse pharmaceutical excipients.
- Explore excipient categories, dosage forms, and related information.

### Pharmaceutical Grades
- Browse pharmaceutical grades.
- Review grade descriptions, purity information, applications, and examples of associated APIs.
- Access available Persian-language descriptions.

### Additional Information
- Explore modified excipient grades.
- Review recorded API–excipient incompatibilities.
- Navigate between related pharmaceutical information.
- Use search and filtering functionality to find records.

## 🖥️ Screenshots

### API Explorer — Light Mode
![API Explorer Light Mode](Screenshots/shot%201%20white%20mode%20(API%20page).png)

### API Explorer — Dark Mode
![API Explorer Dark Mode](Screenshots/shot%202%20Dark%20mode%20(API%20page).png)

### Excipient Explorer — Dark Mode
![Excipient Explorer](Screenshots/shot%203%20Dark%20mode%20(Excipient%20page).png)

### Pharmaceutical Grades — Dark Mode
![Pharmaceutical Grades](Screenshots/shot%204%20Dark%20mode%20(Grade%20page).png)

## 🧰 Technologies Used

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

## 🏗️ Project Architecture

The full application follows a client-server architecture:

- **Frontend:** Provides the user interface and application interactions.
- **Backend:** Uses Node.js and Express to serve the frontend and provide database-backed API endpoints.
- **Database:** SQLite stores pharmaceutical records and their relationships.
- **Testing:** Automated API tests use Node.js's built-in test runner and Supertest.

The standalone root-level `index.html` is a separate static preview. It contains its own presentation and demo data and does not require the backend.

## 🗃️ Database Overview

The application uses five principal data tables:

| Table | Description | Records |
|---|---|---:|
| `apis` | Active pharmaceutical ingredients | 58 |
| `excipients` | Pharmaceutical excipients | 59 |
| `pharma_grades` | Pharmaceutical grades | 40 |
| `modified_excipient_grades` | Modified excipient grades | 176 |
| `incompatibilities` | Recorded API–excipient incompatibilities | 5 |

The database also contains a `test` table, which is not part of the five principal application datasets.

For further information, see [DATABASE.md](DATABASE.md).

## ⚙️ Installation and Execution

### Requirements

- Node.js
- npm
- The Pharma Explorer project files
- The SQLite database file, `pharma.db`

### Installation

Clone the repository and install its dependencies:

```bash
git clone https://github.com/ArmanForouharfard/Pharma-Explorer-MK2.git
cd Pharma-Explorer-MK2
npm ci
```

### Database Setup

The Express server expects `pharma.db` in the project root by default. If the database file is not included in the repository, place the supplied database file there before starting the server.

You can override the database location with the `DB_PATH` environment variable.

### Environment Configuration

The application supports these environment variables:

| Variable | Description |
|---|---|
| `PORT` | Server port; defaults to `3000` |
| `DB_PATH` | SQLite database path; defaults to `pharma.db` |

The application can read these values from a local `.env` file. Do not commit private credentials or local environment files.

### Running the Application

Start the server:

```bash
node server.js
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

For detailed instructions, see [INSTALLATION.md](INSTALLATION.md).

## 🔌 API Overview

The backend provides the following GET endpoints:

| Endpoint | Description |
|---|---|
| `/api/health` | Checks database availability and table status |
| `/api/apis` | Retrieves active pharmaceutical ingredient records |
| `/api/excipients` | Retrieves excipient records |
| `/api/grades` | Retrieves pharmaceutical grade records |
| `/api/modified-grades` | Retrieves modified excipient grade records |
| `/api/incompatibilities` | Retrieves recorded incompatibility information |

The backend also includes error handling for unknown API routes, malformed JSON, and oversized request payloads.

For detailed endpoint documentation, see [API.md](API.md).

## 🧪 Testing

The project uses Node.js's built-in test runner.

Run the automated tests with:

```bash
npm test
```

The automated test suite covers API health checks and selected error-handling scenarios.

Additional manual testing has been performed to evaluate application functionality, navigation, search, filtering, database availability, and frontend fallback behavior.

See [TESTING.md](TESTING.md) for further details.

## 📁 Project Structure

```text
Pharma-Explorer-MK2/
├── data/                       # CSV data exports
├── public/
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   ├── adapters.js
│   │   ├── api.js
│   │   └── app.js
│   └── index.html              # Main frontend served by Express
├── Screenshots/                # Application screenshots
├── src/
│   └── routes/                 # JSON route/data files
├── tests/
│   └── api.test.js
├── index.html                  # Standalone static demo for GitHub Pages
├── server.js
├── import-data.js
├── package.json
├── package-lock.json
├── .gitignore
├── README.md
├── API.md
├── DATABASE.md
├── INSTALLATION.md
└── TESTING.md
```

The repository may also contain supporting CSV exports and review materials used during data organization.

## ⚠️ Project Scope and Limitations

Pharma Explorer is an educational and informational software project.

The information presented by the application is intended to support pharmaceutical data exploration and organization. It should not be considered a substitute for official pharmacopeial documentation, manufacturer specifications, professional pharmaceutical judgment, or clinical guidance.

The completeness and scientific accuracy of individual records depend on the underlying data sources and subsequent validation.

## 🤖 AI Tools and Development Assistance

Several AI-powered tools were used as development assistants during the design, prototyping, implementation, testing, and documentation of Pharma Explorer. Each tool contributed to different stages of the project's development.

### Base44
Base44 was used during the initial prototyping and development stages to create early versions of the application and establish parts of its initial structure.

### Google Gemini
Google Gemini assisted with the design and development of early versions of Pharma Explorer, including aspects of its initial application structure and user interface. The exact model version could not be confirmed and is therefore not specified.

### ChatGPT
**Developer:** OpenAI  
**Model:** GPT-6  
**Assistant Name:** Nora

ChatGPT was used as a technical and educational development assistant during the project's implementation and finalization stages. Its contributions included:

- Software architecture guidance and code review.
- Assistance with JavaScript and Node.js development.
- SQLite database design and management guidance.
- API implementation and error-handling review.
- Test planning and software quality assurance.
- Project structure and organization review.
- Technical documentation and installation guide preparation.

### Development Responsibility

These AI tools were used as supporting development assistants rather than replacements for the developer. Final technical decisions, implementation, code execution, testing, result verification, and preparation of the final project version were carried out and reviewed by the developer.

| Tool | Main Contribution |
|---|---|
| Base44 | Initial prototyping and application development |
| Google Gemini | Early design and development assistance |
| ChatGPT (GPT-6) | Technical guidance, implementation support, testing, and documentation |

## 📌 Version Information

**Project:** Pharma Explorer  
**Version:** 2.0.0  
**Backend:** Node.js and Express.js  
**Database:** SQLite  
**License:** ISC (as specified in `package.json`)

---

> [!WARNING]
> **🧬 Data Verification Notice:** The pharmaceutical data currently included in Pharma Explorer is still under development and has not yet been fully verified. All records must be independently checked against reliable, authoritative sources before being used for research, formulation, manufacturing, quality control, clinical, or any other practical activity. Do not rely on this application as the sole source of pharmaceutical information.

*Pharma Explorer — Pharmaceutical Information Exploration and Organization*
