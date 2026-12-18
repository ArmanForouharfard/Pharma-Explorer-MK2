
(function (global) {
  "use strict";

  async function fetchJson(endpoint) {
    const response = await fetch(endpoint);
    const result = await response.json();

    if (!response.ok) {
      const message =
        result?.error?.message ||
        `Request failed: ${endpoint} (${response.status})`;

      throw new Error(message);
    }

    // Support the old API response format during migration.
    if (Array.isArray(result)) {
      return result;
    }

    // Support the new standardized API response format.
    if (
      result &&
      result.success === true &&
      Array.isArray(result.data)
    ) {
      return result.data;
    }

    // Handle standardized API errors.
    if (result && result.success === false && result.error) {
      throw new Error(
        result.error.message || `Request failed: ${endpoint}`
      );
    }

    throw new Error(`Invalid JSON response from ${endpoint}`);
  }


  async function loadAll() {
    if (!global.PharmaAdapters) {
      throw new Error("PharmaAdapters is not available.");
    }

    const [
      apis,
      excipients,
      grades,
      modifiedGrades,
      incompatibilities
    ] = await Promise.all([
      fetchJson("/api/apis"),
      fetchJson("/api/excipients"),
      fetchJson("/api/grades"),
      fetchJson("/api/modified-grades"),
      fetchJson("/api/incompatibilities")
    ]);

    const rawData = {
      apis,
      excipients,
      grades,
      modifiedGrades,
      incompatibilities
    };

    return global.PharmaAdapters.adaptAll(rawData);
  }

  global.PharmaAPI = Object.freeze({
    loadAll
  });

})(window);
