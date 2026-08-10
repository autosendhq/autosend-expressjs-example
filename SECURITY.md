# Security Policy

## About this project

This repository is a **local development example**. It runs an Express server
with no authentication and no CORS policy that forwards requests to the AutoSend
API using your own API key. It is meant to be run on `localhost` while you are
actively working with it, and it should never be deployed to a public host.

If you deploy it publicly and your key is abused, that is a configuration
problem rather than a vulnerability in this code.

## Reporting a vulnerability

Please report security issues privately — do not open a public GitHub issue.

- Email **support@autosend.com** with `SECURITY` in the subject line
- Or use GitHub's [private vulnerability reporting](https://github.com/autosendhq/autosend-expressjs-example/security/advisories/new)

Please include:

- What the issue is and where in the code it lives
- Steps to reproduce, ideally as a `curl` command against a local server
- What an attacker could achieve with it

We will acknowledge your report and keep you updated as we work on a fix. Please
give us a reasonable window to release one before disclosing publicly.

## Scope

In scope for this repository:

- Request handling in `src/` — routing, body parsing, param handling
- Anything that causes the example server to send a request the caller did not
  intend, such as reaching an unintended API endpoint
- Credential handling — anything that leaks `AUTOSEND_API_KEY` or
  `AUTOSEND_ACCOUNT_API_KEY` into logs, responses, or version control

Out of scope:

- The AutoSend API itself — report those to support@autosend.com
- The [`autosendjs`](https://www.npmjs.com/package/autosendjs) SDK — report
  those on the SDK's own repository
- Express itself — report those to the
  [Express security team](https://expressjs.com/en/resources/contributing.html#security-policies-and-procedures)
- Consequences of deploying this server publicly, which it is documented not to
  support

## Never commit your keys

`.env` is git-ignored and must stay that way. Only `.env.example`, which
contains placeholders, belongs in version control. If you commit a real key,
rotate it immediately in the
[AutoSend dashboard](https://autosend.com/account/api-key) — removing the commit
is not enough.
