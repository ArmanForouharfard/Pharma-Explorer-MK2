
const fs = require("node:fs");
const path = require("node:path");
const Database = require("better-sqlite3");
const { parse } = require("csv-parse/sync");

const ROOT = __dirname;
const DATA_DIR = path.join(ROOT, "data");
const DB_PATH = path.join(ROOT, "pharma.db");

// Expected CSV files, database tables, and record counts.
const SOURCES = [
  {
    file: "ActiveIngredient_export.csv",
    table: "apis",
    expected: 58,
    columns: [
      "code", "name", "category", "bcs", "description",
      "dosage_forms", "variants", "indications", "excipient_note",
      "excipient_codes", "data_flag", "created_date", "updated_date",
      "created_by_id", "is_sample", "base44_id"
    ],
    required: ["code", "name", "id"]
  },
  {
    file: "Excipient_export.csv",
    table: "excipients",
    expected: 59,
    columns: [
      "code", "name", "category", "dosage_forms", "description",
      "alias_codes", "note", "base44_id", "created_date",
      "updated_date", "created_by_id", "is_sample"
    ],
    required: ["code", "name", "id"]
  },
  {
    file: "PharmaGrade_export.csv",
    table: "pharma_grades",
    expected: 40,
    columns: [
      "slug", "name", "purity", "focus", "description",
      "applications", "example_apis", "persian_name",
      "persian_purity", "persian_focus", "persian_description",
      "sort_order", "base44_id", "created_date", "updated_date",
      "created_by_id", "is_sample"
    ],
    required: ["slug", "name", "id"]
  },
  {
    file: "ModifiedExcipientGrade_export.csv",
    table: "modified_excipient_grades",
    expected: 176,
    columns: [
      "excipient_code", "name", "sort_order", "base44_id",
      "created_date", "updated_date", "created_by_id", "is_sample"
    ],
    required: ["excipient_code", "name", "id"]
  },
  {
    file: "Incompatibility_export.csv",
    table: "incompatibilities",
    expected: 5,
    columns: [
      "api_code", "excipient_code", "reason", "base44_id",
      "created_date", "updated_date", "created_by_id", "is_sample"
    ],
    required: ["api_code", "excipient_code", "reason", "id"]
  }
];

// Read and validate a CSV file.
function readCsv(source) {
  const filePath = path.join(DATA_DIR, source.file);

  if (!fs.existsSync(filePath)) {
    throw new Error(`Missing CSV file: ${filePath}`);
  }

  const records = parse(
    fs.readFileSync(filePath, "utf8"),
    {
      columns: true,
      bom: true,
      skip_empty_lines: true,
      relax_column_count: false
    }
  );

  if (records.length !== source.expected) {
    throw new Error(
      `${source.file}: expected ${source.expected} records, ` +
      `but found ${records.length}.`
    );
  }

  const headers = Object.keys(records[0] || {});
  const missingHeaders = source.required.filter(
    header => !headers.includes(header)
  );

  if (missingHeaders.length) {
    throw new Error(
      `${source.file}: missing headers: ${missingHeaders.join(", ")}`
    );
  }

  return records;
}

// Convert numeric fields safely.
function toIntegerOrNull(value, field, file, rowNumber) {
  if (value === undefined || value === null || value === "") {
    return null;
  }

  const number = Number(value);

  if (!Number.isInteger(number)) {
    throw new Error(
      `${file}, row ${rowNumber}: invalid ${field}: ${value}`
    );
  }

  return number;
}

// Convert CSV Boolean values into SQLite integers.
function toBooleanInteger(value, file, rowNumber) {
  if (value === "true" || value === "1") return 1;
  if (value === "false" || value === "0" || value === "") return 0;

  throw new Error(
    `${file}, row ${rowNumber}: invalid is_sample value: ${value}`
  );
}

// Map Base44 records to our SQLite columns.
function mapRecord(record, source, rowNumber) {
  const mapped = {};

  for (const column of source.columns) {
    if (column === "base44_id") {
      mapped[column] = record.id;
    } else if (column === "is_sample") {
      mapped[column] = toBooleanInteger(
        record.is_sample,
        source.file,
        rowNumber
      );
    } else if (column === "sort_order") {
      mapped[column] = toIntegerOrNull(
        record.sort_order,
        "sort_order",
        source.file,
        rowNumber
      );
    } else {
      mapped[column] = record[column] ?? "";
    }
  }

  for (const field of source.required) {
    if (!record[field]) {
      throw new Error(
        `${source.file}, row ${rowNumber}: empty required field "${field}".`
      );
    }
  }

  if (!mapped.base44_id) {
    throw new Error(
      `${source.file}, row ${rowNumber}: Base44 ID is empty.`
    );
  }

  return mapped;
}

// Insert records using parameterized SQL.
function insertRecords(db, source, records) {
  const columnNames = source.columns
    .map(column => `"${column}"`)
    .join(", ");

  const placeholders = source.columns
    .map(() => "?")
    .join(", ");

  const sql =
    `INSERT INTO "${source.table}" (${columnNames}) ` +
    `VALUES (${placeholders})`;

  const insert = db.prepare(sql);

  for (let i = 0; i < records.length; i++) {
    const mapped = mapRecord(records[i], source, i + 2);

    insert.run(
      source.columns.map(column => mapped[column])
    );
  }
}

// Main import process.
function main() {
  if (!fs.existsSync(DB_PATH)) {
    throw new Error(`Database not found: ${DB_PATH}`);
  }

  // Read and validate all CSVs before changing the database.
  const allData = SOURCES.map(source => ({
    source,
    records: readCsv(source)
  }));

  const db = new Database(DB_PATH);

  try {
    // Foreign-key enforcement must be enabled for this connection.
    db.pragma("foreign_keys = ON");

    if (db.pragma("foreign_keys", { simple: true }) !== 1) {
      throw new Error("Could not enable foreign-key enforcement.");
    }

    // Refuse to import into non-empty tables.
    for (const { source } of allData) {
      const result = db
        .prepare(`SELECT COUNT(*) AS count FROM "${source.table}"`)
        .get();

      if (result.count !== 0) {
        throw new Error(
          `Table "${source.table}" already contains ${result.count} rows. ` +
          "Import cancelled to prevent duplicate records."
        );
      }
    }

    // One transaction: either everything succeeds or everything rolls back.
    const importTransaction = db.transaction(() => {

      for (const { source, records } of allData) {
        insertRecords(db, source, records);

        console.log(
          `Imported ${records.length} records into ${source.table}`
        );
      }

      // Verify expected counts before committing.
      for (const { source } of allData) {
        const result = db
          .prepare(`SELECT COUNT(*) AS count FROM "${source.table}"`)
          .get();

        if (result.count !== source.expected) {
          throw new Error(
            `Count verification failed for ${source.table}: ` +
            `expected ${source.expected}, found ${result.count}.`
          );
        }
      }

      // Verify all foreign-key relationships.
      const fkErrors = db.pragma("foreign_key_check");

      if (fkErrors.length > 0) {
        throw new Error(
          `Foreign-key errors: ${JSON.stringify(fkErrors.slice(0, 10))}`
        );
      }
    });

    importTransaction();

    console.log("\n================================");
    console.log("IMPORT COMPLETED SUCCESSFULLY");
    console.log("================================");

    console.log("\nFinal record counts:");

    for (const { source } of allData) {
      const result = db
        .prepare(`SELECT COUNT(*) AS count FROM "${source.table}"`)
        .get();

      console.log(`${source.table}: ${result.count}`);
    }

    console.log("\nForeign-key verification: PASSED");

  } finally {
    db.close();
  }
}

// Execute and report errors.
try {
  main();
} catch (error) {
  console.error("\nIMPORT FAILED:");
  console.error(error.message);
  console.error("\nNo partial transaction should remain.");
  process.exitCode = 1;
}
