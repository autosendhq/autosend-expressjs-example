import "dotenv/config";

const REQUIRED_ENV_VARS = ["AUTOSEND_API_KEY"];

for (const key of REQUIRED_ENV_VARS) {
  if (!process.env[key]) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
}

export default {
  port: Number(process.env.PORT) || 3000,
  autosendApiKey: process.env.AUTOSEND_API_KEY,
  // Account-level key — only required for the /account/projects routes.
  // Not in REQUIRED_ENV_VARS so the server still starts without it.
  autosendAccountApiKey: process.env.AUTOSEND_ACCOUNT_API_KEY,
  autosendBaseUrl:
    process.env.AUTOSEND_BASE_URL || "https://api.autosend.com/v1/",
};
