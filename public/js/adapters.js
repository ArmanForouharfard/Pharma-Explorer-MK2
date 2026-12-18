
/*
 * Pharma Explorer — Frontend Data Adapters
 *
 * Purpose:
 * Convert raw SQLite/Express API records into the legacy object shapes
 * currently consumed by js/app.js.
 *
 * This file does NOT fetch data. api.js will handle HTTP requests.
 */

(function (global) {
  "use strict";

  function textValue(value) {
    return value === null || value === undefined ? "" : String(value);
  }

  /*
   * SQLite stores multi-value fields as JSON text.
   * Convert them into JavaScript arrays.
   */
  function parseArray(value, fieldName) {
    if (Array.isArray(value)) return value.slice();

    if (value === null || value === undefined || value === "") {
      return [];
    }

    if (typeof value !== "string") {
      throw new TypeError(
        `Expected "${fieldName}" to be a JSON array or array.`
      );
    }

    let parsed;

    try {
      parsed = JSON.parse(value);
    } catch (error) {
      throw new Error(
        `Could not parse "${fieldName}" as JSON. Check the database value.`
      );
    }

    if (!Array.isArray(parsed)) {
      throw new TypeError(
        `Expected "${fieldName}" to contain a JSON array.`
      );
    }

    return parsed;
  }

  /*
   * Build an alias -> canonical-code lookup.
   * Example: SiO2 -> cSiO2
   */
  function buildAliasMap(rawExcipients) {
    const aliases = new Map();

    rawExcipients.forEach((record) => {
      const canonicalCode = textValue(record.code).trim();

      if (!canonicalCode) return;

      aliases.set(canonicalCode, canonicalCode);

      const aliasCodes = parseArray(
        record.alias_codes,
        `excipients.alias_codes (${canonicalCode})`
      );

      aliasCodes.forEach((alias) => {
        const aliasCode = textValue(alias).trim();

        if (aliasCode) {
          aliases.set(aliasCode, canonicalCode);
        }
      });
    });

    return aliases;
  }

  function canonicalCode(code, aliasMap) {
    const value = textValue(code).trim();

    return aliasMap && aliasMap.has(value)
      ? aliasMap.get(value)
      : value;
  }

  /*
   * API adapter
   */
  function mapApi(record, aliasMap) {
    return {
      code: textValue(record.code),
      name: textValue(record.name),
      cat: textValue(record.category),
      bcs: textValue(record.bcs),

      forms: parseArray(
        record.dosage_forms,
        "apis.dosage_forms"
      ),

      explain: textValue(record.description),

      versions: parseArray(
        record.variants,
        "apis.variants"
      ),

      fields: parseArray(
        record.indications,
        "apis.indications"
      ),

      excipNote: textValue(record.excipient_note),

      excipTags: parseArray(
        record.excipient_codes,
        "apis.excipient_codes"
      ).map((code) => canonicalCode(code, aliasMap))
    };
  }

  /*
   * Excipient adapter
   */
  function mapExcipient(record) {
    return {
      code: textValue(record.code),
      name: textValue(record.name),
      cat: textValue(record.category),

      forms: parseArray(
        record.dosage_forms,
        "excipients.dosage_forms"
      ),

      explain: textValue(record.description)
    };
  }

  /*
   * Pharma grade adapter
   */
  function mapGrade(record) {
    return {
      id: textValue(record.slug),
      name: textValue(record.name),
      purity: textValue(record.purity),
      focus: textValue(record.focus),
      description: textValue(record.description),

      applications: parseArray(
        record.applications,
        "pharma_grades.applications"
      ),

      apis: parseArray(
        record.example_apis,
        "pharma_grades.example_apis"
      ),

      persian: {
        name: textValue(record.persian_name),
        purity: textValue(record.persian_purity),
        focus: textValue(record.persian_focus),
        description: textValue(record.persian_description)
      }
    };
  }

  /*
   * Modified excipient grades adapter
   * Groups grades by their parent excipient code.
   */
  function mapModifiedGrades(records, aliasMap) {
    const modified = Object.create(null);

    records.forEach((record) => {
      const code = canonicalCode(
        record.excipient_code,
        aliasMap
      );

      const name = textValue(record.name);

      if (!code || !name) return;

      if (!modified[code]) {
        modified[code] = [];
      }

      if (!modified[code].includes(name)) {
        modified[code].push(name);
      }
    });

    return modified;
  }

  /*
   * Incompatibility adapter
   */
  function mapIncompatibility(record, aliasMap) {
    return {
      api: textValue(record.api_code),

      exc: canonicalCode(
        record.excipient_code,
        aliasMap
      ),

      reason: textValue(record.reason)
    };
  }

  /*
   * Main adapter:
   * Converts all five endpoint responses.
   */
  function adaptAll(rawData) {
    if (!rawData || typeof rawData !== "object") {
      throw new TypeError(
        "Pharma Explorer data must be an object."
      );
    }

    const requiredCollections = [
      "apis",
      "excipients",
      "grades",
      "modifiedGrades",
      "incompatibilities"
    ];

    requiredCollections.forEach((key) => {
      if (!Array.isArray(rawData[key])) {
        throw new TypeError(
          `Missing or invalid "${key}" collection. Expected an array.`
        );
      }
    });

    const aliasMap = buildAliasMap(rawData.excipients);

    return {
      API: rawData.apis.map((record) =>
        mapApi(record, aliasMap)
      ),

      EXC: rawData.excipients.map(mapExcipient),

      gradesData: rawData.grades.map(mapGrade),

      MODIFIED: mapModifiedGrades(
        rawData.modifiedGrades,
        aliasMap
      ),

      INCOMPATIBILITIES: rawData.incompatibilities.map(
        (record) => mapIncompatibility(record, aliasMap)
      )
    };
  }

  /*
   * Make adapters available to other frontend scripts.
   */
  global.PharmaAdapters = Object.freeze({
    adaptAll,
    mapApi,
    mapExcipient,
    mapGrade,
    mapModifiedGrades,
    mapIncompatibility,
    buildAliasMap,
    canonicalCode
  });

})(window);
