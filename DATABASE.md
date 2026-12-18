# Database Documentation

**Project:** Pharma Explorer  
**Database Engine:** SQLite  
**Database File:** `pharma.db`

## 1. Overview

Pharma Explorer uses SQLite as its relational database management system.

The database stores pharmaceutical information in structured tables and maintains relationships between active pharmaceutical ingredients, excipients, modified excipient grades, pharmaceutical grades, and recorded incompatibilities.

The database contains five principal application tables:

1. `apis`
2. `excipients`
3. `pharma_grades`
4. `modified_excipient_grades`
5. `incompatibilities`

An additional `test` table is present in the database but is not part of the five principal application datasets.

## 2. Database Record Counts

The verified record counts for the current project database are:

| Table | Number of Records |
|---|---:|
| `apis` | 58 |
| `excipients` | 59 |
| `pharma_grades` | 40 |
| `modified_excipient_grades` | 176 |
| `incompatibilities` | 5 |

These counts describe the database version reviewed during project finalization and may change if the data is updated.

## 3. Table Structures

### 3.1. apis

Stores information about Active Pharmaceutical Ingredients.

| Column | Data Type | Description |
|---|---|---|
| id | INTEGER | Primary key, auto-increment |
| code | TEXT | Unique, required record code |
| name | TEXT | Required API name |
| category | TEXT | API category |
| bcs | TEXT | Biopharmaceutics Classification System information |
| description | TEXT | General description |
| dosage_forms | TEXT | Associated dosage forms |
| variants | TEXT | Available variants |
| indications | TEXT | Recorded indications |
| excipient_note | TEXT | Additional excipient-related notes |
| excipient_codes | TEXT | Associated excipient codes stored as text |
| data_flag | TEXT | Data status or classification flag |
| created_date | TEXT | Record creation date |
| updated_date | TEXT | Last update date |
| created_by_id | TEXT | Creator identifier |
| is_sample | INTEGER | Sample-record indicator |
| base44_id | TEXT | External source identifier |

**Constraints and indexes:**
- `id` is the primary key.
- `code` is UNIQUE and NOT NULL.
- `base44_id` has a unique index.

### 3.2. excipients

Stores information about pharmaceutical excipients.

| Column | Data Type | Description |
|---|---|---|
| id | INTEGER | Primary key, auto-increment |
| code | TEXT | Unique, required excipient code |
| name | TEXT | Required excipient name |
| category | TEXT | Excipient category |
| dosage_forms | TEXT | Associated dosage forms |
| description | TEXT | General description |
| alias_codes | TEXT | Alternative codes |
| note | TEXT | Additional information |
| base44_id | TEXT | External source identifier |
| created_date | TEXT | Record creation date |
| updated_date | TEXT | Last update date |
| created_by_id | TEXT | Creator identifier |
| is_sample | INTEGER | Sample-record indicator |

**Constraints and indexes:**
- `id` is the primary key.
- `code` is UNIQUE and NOT NULL.
- `base44_id` has a unique index.

### 3.3. pharma_grades

Stores pharmaceutical grade information.

| Column | Data Type | Description |
|---|---|---|
| id | INTEGER | Primary key, auto-increment |
| slug | TEXT | Unique grade identifier |
| name | TEXT | Required grade name |
| purity | TEXT | Recorded purity information |
| focus | TEXT | Grade focus or intended characteristics |
| description | TEXT | Grade description |
| applications | TEXT | Recorded applications |
| example_apis | TEXT | Example associated APIs |
| persian_name | TEXT | Persian grade name |
| persian_purity | TEXT | Persian purity information |
| persian_focus | TEXT | Persian focus information |
| persian_description | TEXT | Persian description |
| sort_order | INTEGER | Display order |
| base44_id | TEXT | External source identifier |
| created_date | TEXT | Record creation date |
| updated_date | TEXT | Last update date |
| created_by_id | TEXT | Creator identifier |
| is_sample | INTEGER | Sample-record indicator |

**Constraints and indexes:**
- `id` is the primary key.
- `slug` is UNIQUE and NOT NULL.
- `base44_id` has a unique index.

### 3.4. modified_excipient_grades

Stores modified grades associated with pharmaceutical excipients.

| Column | Data Type | Description |
|---|---|---|
| id | INTEGER | Primary key, auto-increment |
| excipient_code | TEXT | Related excipient code |
| name | TEXT | Required modified grade name |
| sort_order | INTEGER | Display order |
| base44_id | TEXT | External source identifier |
| created_date | TEXT | Record creation date |
| updated_date | TEXT | Last update date |
| created_by_id | TEXT | Creator identifier |
| is_sample | INTEGER | Sample-record indicator |

**Constraints and indexes:**
- `id` is the primary key.
- `excipient_code` references `excipients(code)`.
- The combination of `excipient_code` and `name` is UNIQUE.
- `base44_id` has a unique index.

### 3.5. incompatibilities

Stores recorded incompatibility relationships between APIs and excipients.

| Column | Data Type | Description |
|---|---|---|
| id | INTEGER | Primary key, auto-increment |
| api_code | TEXT | Related API code |
| excipient_code | TEXT | Related excipient code |
| reason | TEXT | Required incompatibility explanation |
| base44_id | TEXT | External source identifier |
| created_date | TEXT | Record creation date |
| updated_date | TEXT | Last update date |
| created_by_id | TEXT | Creator identifier |
| is_sample | INTEGER | Sample-record indicator |

**Constraints and indexes:**
- `id` is the primary key.
- `api_code` references `apis(code)`.
- `excipient_code` references `excipients(code)`.
- `base44_id` has a unique index.

## 4. Relationships Between Tables

The database uses foreign key constraints to maintain selected relationships between records.

### Modified Excipient Grades

The `modified_excipient_grades` table references the `excipients` table through:

```sql
FOREIGN KEY (excipient_code)
REFERENCES excipients(code)
```

This associates each modified grade with its corresponding excipient.

### Incompatibilities

The `incompatibilities` table contains two foreign key relationships:

```sql
FOREIGN KEY (api_code)
REFERENCES apis(code)
```

```sql
FOREIGN KEY (excipient_code)
REFERENCES excipients(code)
```

These relationships connect each incompatibility record to the corresponding API and excipient.

### API–Excipient Code Field

The `apis.excipient_codes` column stores associated excipient codes as TEXT.

It is not defined as a formal SQLite foreign key.

## 5. Database Indexes and Constraints

The database uses several constraints to improve data consistency:

- Primary keys identify individual records.
- UNIQUE constraints prevent duplicate codes and identifiers.
- NOT NULL constraints ensure required fields contain values.
- Foreign keys connect selected records across tables.
- Unique indexes are defined for the `base44_id` columns.

SQLite also creates internal autoindexes to enforce UNIQUE constraints.

The `sqlite_sequence` table is an SQLite internal table used to maintain AUTOINCREMENT values.

## 6. Additional Table

### test

The database contains an additional table named `test`:

```sql
CREATE TABLE test (
    id INTEGER PRIMARY KEY,
    name TEXT
);
```

This table is separate from the five principal application datasets and is not included in the application record counts presented above.

## 7. Database Configuration

The backend connects to the database using the `better-sqlite3` package.

The database path is configured through the `DB_PATH` environment variable.

Foreign key enforcement is enabled by the backend using:

```javascript
db.pragma("foreign_keys = ON");
```

The server is configured to require an existing database file rather than automatically creating a new empty database.

## 8. Database Integrity

During project validation, database integrity and foreign key relationships were checked.

The database was also reviewed for:
- Expected table availability.
- Record counts.
- Primary key and UNIQUE constraints.
- Declared foreign key relationships.

## 9. Data Limitations

The database is designed for educational and informational use.

Although structural constraints help maintain data consistency, they do not independently guarantee the scientific accuracy or completeness of pharmaceutical information.

Individual records should be validated against reliable pharmaceutical references before being used for professional or clinical decisions.

---

*Pharma Explorer — Database Documentation*