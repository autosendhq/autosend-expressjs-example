import { Autosend } from "autosendjs";
import config from "../config/index.js";

let client;

// Autosend SDK client. Use this whenever the route you need has an SDK method.
// Lazily created and cached so every controller shares one instance.
// Always authenticated with the project-level key.
function sdk() {
  if (!client) client = new Autosend(config.autosendApiKey);
  return client;
}

// Shared REST request logic for both the project-level and account-level clients.
// Never throws for API-level errors. Returns { success: false, error, statusCode }
// the same way the SDK does, so controllers can handle both uniformly.
async function requestWithKey(apiKey, missingKeyMessage, path, options = {}) {
  if (!apiKey) {
    return {
      success: false,
      error: { message: missingKeyMessage },
      statusCode: 401,
    };
  }

  const response = await fetch(`${config.autosendBaseUrl}${path}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    return {
      success: false,
      error: data?.error ?? {
        message: `Request failed with status ${response.status}`,
      },
      statusCode: response.status,
    };
  }

  return {
    success: true,
    data: data?.data ?? data,
    statusCode: response.status,
  };
}

// Raw REST call, authenticated with the project-level key (AUTOSEND_API_KEY).
// Use for routes the SDK doesn't wrap yet.
// path is relative to the API base, e.g. "contact-lists" or "templates/tmpl_123".
function rest(path, options = {}) {
  return requestWithKey(
    config.autosendApiKey,
    "AUTOSEND_API_KEY is not set in the .env file",
    path,
    options
  );
}

// Raw REST call, authenticated with the account-level key (AUTOSEND_ACCOUNT_API_KEY).
// Required for org-scoped routes such as /account/projects, which manage
// projects across the whole account rather than data within one project.
function accountRest(path, options = {}) {
  return requestWithKey(
    config.autosendAccountApiKey,
    "AUTOSEND_ACCOUNT_API_KEY is not set in the .env file, required for account-level routes",
    path,
    options
  );
}

export default { sdk, rest, accountRest };
