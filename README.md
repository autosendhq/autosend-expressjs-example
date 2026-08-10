# AutoSend Express.js Example

A local [Express](https://expressjs.com) server exposing every route in the [AutoSend](https://autosend.com) API as an HTTP endpoint, organized by resource. Send real requests with your own body, params, or query string and see the live API response.

## Prerequisites

- Node.js 18+
- An [AutoSend](https://autosend.com) account with an API key

## Setup

Clone the repository:

```bash
git clone https://github.com/autosendhq/autosend-expressjs-example.git
cd autosend-expressjs-example
```

Install dependencies:

```bash
npm install
```

Copy the example environment file:

```bash
cp .env.example .env
```

Set `AUTOSEND_API_KEY` in `.env` to a key from your [AutoSend dashboard](https://autosend.com/account/api-key) (see [docs](https://docs.autosend.com/api-keys)). This authenticates every route except `/account/projects`, which needs the separate `AUTOSEND_ACCOUNT_API_KEY`. That key is only required if you're using that route. `PORT` and `AUTOSEND_BASE_URL` are optional, see the comments in `.env.example` for their defaults.

## Running the server

```bash
npm start
```

Starts the server on `http://localhost:3000` (override with `PORT=4000 npm start`). `GET /` lists every mounted resource.

For development, restart on every save:

```bash
npm run dev
```

## Testing a route

Every route below is a real HTTP endpoint on the running server. Send whatever body, path params, or query string you want. It's forwarded straight through to AutoSend, and you get the real response back as JSON.

```bash
# body
curl -X POST http://localhost:3000/mails/send \
  -H "Content-Type: application/json" \
  -d '{
    "from": { "email": "hello@example.com" },
    "to": { "email": "user@example.com" },
    "subject": "Hello from Express",
    "html": "<h1>Hello from AutoSend!</h1>"
  }'

# path params
curl http://localhost:3000/contacts/contact_123

# query string
curl "http://localhost:3000/templates/search?query=welcome"
```

Or import the routes into Postman/Insomnia and hit `http://localhost:3000` directly.

## Architecture

Express, structured the way a production API would be, with each layer having one job.

```
server.js                # Entry point. Calls app.listen(), handles SIGTERM/SIGINT
src/
├── app.js                # Builds the Express app: JSON body parsing, routers, notFound, errorHandler
├── config/                # Environment variables, validated and centralized (fails fast if AUTOSEND_API_KEY is missing)
├── constants/
│   └── http-methods.js    # HTTP method strings used when building outbound REST calls
├── routes/                # *.routes.js, one express.Router() per resource, only maps "METHOD /path" to a controller function
│   └── index.js           # Mounts every resource router at its base path (e.g. contacts.routes.js at /contacts)
├── controllers/           # *.controller.js, one file per resource, reads req.params/query/body and calls a service
├── services/
│   └── autosend.service.js  # The only place that talks to AutoSend: SDK client and raw REST client
├── middlewares/            # asyncHandler, errorHandler, notFound. All three respond with the same
│                             { success, data|error, statusCode } shape as the service layer
└── utils/
    └── http.js            # sendJson, sendResult, toQueryString
```

Request flow: `server.js` starts the app built in `src/app.js`, which parses the body and hands the request to the resource routers from `src/routes/`. The matching route calls a function in `src/controllers/`, which reads the request and calls `src/services/autosend.service.js` to talk to AutoSend, then sends the response.

## How the routing is wired

Each resource file creates its own `express.Router()` and registers paths **relative to where it's mounted**. `src/routes/index.js` owns the mount points:

```js
// src/routes/contacts.routes.js — mounted at /contacts
router.get("/:id", controller.get);        // → GET /contacts/:id
```

So to find the full path of any route, combine the `basePath` in `src/routes/index.js` with the path in the resource's routes file. Most resources mount at their own name; the two exceptions are `emails.routes.js` (mounted at `/mails`) and `projects.routes.js` (mounted at `/account/projects`), because that's what the AutoSend API calls them.

**Route ordering matters.** Express matches routes in registration order, so a static path must be registered before a dynamic param at the same depth — `/search` before `/:id`, or `GET /templates/search` would match the `/:id` route with `id = "search"`. The routes files that need this have a comment saying so.

Errors are never thrown at the client. Every controller is wrapped in `asyncHandler`, which passes a rejected promise to `next()` so it lands in `src/middlewares/error-handler.js` and comes back in the same JSON envelope as everything else.

## SDK vs. REST

The official [`autosendjs`](https://www.npmjs.com/package/autosendjs) SDK currently wraps a subset of the API. Controllers for those routes call `autosend.sdk()` directly (see `emails.controller.js`, `contacts.controller.js`, and `inbound-emails.controller.js` in `src/controllers/`). For every other documented route, the controller calls `autosend.rest()`, a thin `fetch` wrapper with `Authorization: Bearer <key>`. Both live in `src/services/autosend.service.js`. As the SDK grows, the corresponding controllers will be migrated from REST to SDK calls. Contributions welcome, see [CONTRIBUTING.md](CONTRIBUTING.md).

Every response is JSON in the shape `{ success, data, error, statusCode }`. The HTTP status code always mirrors `statusCode`, whether the call went through the SDK or raw REST.

## Project vs. account key

Every route is authenticated with the project-level `AUTOSEND_API_KEY`, via `autosend.sdk()` or `autosend.rest()`. The one exception is `/account/projects`, which manages projects across the whole account and needs the separate `AUTOSEND_ACCOUNT_API_KEY`, via `autosend.accountRest()` (see `src/controllers/projects.controller.js`). The server still starts fine without `AUTOSEND_ACCOUNT_API_KEY` set. If it's missing, those routes just return a `401` with a clear message instead of failing silently.

## Route coverage

| Resource           | Route                                                        | Handler                                   |
| ------------------ | ------------------------------------------------------------ | ----------------------------------------- |
| Emails             | `POST /mails/send`                                           | `src/routes/emails.routes.js`             |
| Emails             | `POST /mails/bulk`                                           | `src/routes/emails.routes.js`             |
| Contacts           | `POST /contacts`                                             | `src/routes/contacts.routes.js`           |
| Contacts           | `GET /contacts/:id`                                          | `src/routes/contacts.routes.js`           |
| Contacts           | `DELETE /contacts/:id`                                       | `src/routes/contacts.routes.js`           |
| Contacts           | `DELETE /contacts/user-id/:userId`                           | `src/routes/contacts.routes.js`           |
| Contacts           | `POST /contacts/upsert`                                      | `src/routes/contacts.routes.js`           |
| Contacts           | `POST /contacts/bulk-update`                                 | `src/routes/contacts.routes.js`           |
| Contacts           | `POST /contacts/search-by-emails`                            | `src/routes/contacts.routes.js`           |
| Contacts           | `POST /contacts/remove`                                      | `src/routes/contacts.routes.js`           |
| Contacts           | `GET /contacts/:id/unsubscribe-groups`                       | `src/routes/contacts.routes.js`           |
| Contact Lists      | `POST /contact-lists`                                        | `src/routes/contact-lists.routes.js`      |
| Contact Lists      | `GET /contact-lists`                                         | `src/routes/contact-lists.routes.js`      |
| Contact Lists      | `GET /contact-lists/:id`                                     | `src/routes/contact-lists.routes.js`      |
| Contact Lists      | `DELETE /contact-lists/:id`                                  | `src/routes/contact-lists.routes.js`      |
| Contact Lists      | `POST /contact-lists/contacts/bulk-add`                      | `src/routes/contact-lists.routes.js`      |
| Contact Lists      | `POST /contact-lists/contacts/search`                        | `src/routes/contact-lists.routes.js`      |
| Contact Lists      | `POST /contact-lists/:id/contacts/remove`                    | `src/routes/contact-lists.routes.js`      |
| Contact Properties | `POST /contact-properties`                                   | `src/routes/contact-properties.routes.js` |
| Contact Properties | `GET /contact-properties`                                    | `src/routes/contact-properties.routes.js` |
| Contact Properties | `GET /contact-properties/name/:name`                         | `src/routes/contact-properties.routes.js` |
| Contact Properties | `DELETE /contact-properties/name/:name`                      | `src/routes/contact-properties.routes.js` |
| Custom Fields      | `POST /custom-fields`                                        | `src/routes/custom-fields.routes.js`      |
| Custom Fields      | `GET /custom-fields`                                         | `src/routes/custom-fields.routes.js`      |
| Custom Fields      | `GET /custom-fields/fieldName/:name`                         | `src/routes/custom-fields.routes.js`      |
| Custom Fields      | `DELETE /custom-fields/fieldName/:name`                      | `src/routes/custom-fields.routes.js`      |
| Templates          | `POST /templates`                                            | `src/routes/templates.routes.js`          |
| Templates          | `GET /templates`                                             | `src/routes/templates.routes.js`          |
| Templates          | `GET /templates/search`                                      | `src/routes/templates.routes.js`          |
| Templates          | `GET /templates/:id`                                         | `src/routes/templates.routes.js`          |
| Templates          | `PUT /templates/:id`                                         | `src/routes/templates.routes.js`          |
| Templates          | `DELETE /templates/:id`                                      | `src/routes/templates.routes.js`          |
| Templates          | `PATCH /templates/:id/preview-text`                          | `src/routes/templates.routes.js`          |
| Senders            | `POST /senders`                                              | `src/routes/senders.routes.js`            |
| Senders            | `GET /senders`                                               | `src/routes/senders.routes.js`            |
| Senders            | `GET /senders/:id`                                           | `src/routes/senders.routes.js`            |
| Senders            | `DELETE /senders/:id`                                        | `src/routes/senders.routes.js`            |
| Domains            | `POST /domains`                                              | `src/routes/domains.routes.js`            |
| Domains            | `GET /domains`                                               | `src/routes/domains.routes.js`            |
| Domains            | `GET /domains/:domainId`                                     | `src/routes/domains.routes.js`            |
| Domains            | `DELETE /domains/:domainId`                                  | `src/routes/domains.routes.js`            |
| Domains            | `POST /domains/:domainId/verify`                             | `src/routes/domains.routes.js`            |
| Domains            | `POST /domains/:domainId/inbound/enable`                     | `src/routes/domains.routes.js`            |
| Domains            | `POST /domains/:domainId/inbound/disable`                    | `src/routes/domains.routes.js`            |
| Campaigns          | `POST /campaigns`                                            | `src/routes/campaigns.routes.js`          |
| Campaigns          | `GET /campaigns`                                             | `src/routes/campaigns.routes.js`          |
| Campaigns          | `GET /campaigns/:id`                                         | `src/routes/campaigns.routes.js`          |
| Campaigns          | `PATCH /campaigns/:id`                                       | `src/routes/campaigns.routes.js`          |
| Campaigns          | `DELETE /campaigns/:id`                                      | `src/routes/campaigns.routes.js`          |
| Campaigns          | `POST /campaigns/:id/pause`                                  | `src/routes/campaigns.routes.js`          |
| Campaigns          | `POST /campaigns/:id/resume`                                 | `src/routes/campaigns.routes.js`          |
| Campaigns          | `POST /campaigns/:id/abort`                                  | `src/routes/campaigns.routes.js`          |
| Automations        | `POST /automations`                                          | `src/routes/automations.routes.js`        |
| Automations        | `GET /automations`                                           | `src/routes/automations.routes.js`        |
| Automations        | `GET /automations/:id`                                       | `src/routes/automations.routes.js`        |
| Automations        | `PATCH /automations/:id`                                     | `src/routes/automations.routes.js`        |
| Automations        | `DELETE /automations/:id`                                    | `src/routes/automations.routes.js`        |
| Automations        | `POST /automations/:id/pause`                                | `src/routes/automations.routes.js`        |
| Automations        | `POST /automations/:id/resume`                               | `src/routes/automations.routes.js`        |
| Events             | `POST /events`                                               | `src/routes/events.routes.js`             |
| Events             | `GET /events`                                                | `src/routes/events.routes.js`             |
| Events             | `GET /events/eventName/:name`                                | `src/routes/events.routes.js`             |
| Events             | `PATCH /events/eventName/:name`                              | `src/routes/events.routes.js`             |
| Events             | `DELETE /events/eventName/:name`                             | `src/routes/events.routes.js`             |
| Events             | `POST /events/send`                                          | `src/routes/events.routes.js`             |
| Suppression Groups | `POST /suppression-groups`                                   | `src/routes/suppression-groups.routes.js` |
| Suppression Groups | `GET /suppression-groups`                                    | `src/routes/suppression-groups.routes.js` |
| Suppression Groups | `GET /suppression-groups/:groupId`                           | `src/routes/suppression-groups.routes.js` |
| Suppression Groups | `PUT /suppression-groups/:groupId`                           | `src/routes/suppression-groups.routes.js` |
| Suppression Groups | `DELETE /suppression-groups/:groupId`                        | `src/routes/suppression-groups.routes.js` |
| Suppression Groups | `POST /suppression-groups/emails/suppress`                   | `src/routes/suppression-groups.routes.js` |
| Suppression Groups | `POST /suppression-groups/emails/unsuppress`                 | `src/routes/suppression-groups.routes.js` |
| Suppression Groups | `POST /suppression-groups/entries`                           | `src/routes/suppression-groups.routes.js` |
| Webhooks           | `POST /webhooks`                                             | `src/routes/webhooks.routes.js`           |
| Webhooks           | `GET /webhooks`                                              | `src/routes/webhooks.routes.js`           |
| Webhooks           | `GET /webhooks/:id`                                          | `src/routes/webhooks.routes.js`           |
| Webhooks           | `PUT /webhooks/:id`                                          | `src/routes/webhooks.routes.js`           |
| Webhooks           | `DELETE /webhooks/:id`                                       | `src/routes/webhooks.routes.js`           |
| Webhooks           | `GET /webhooks/:id/logs`                                     | `src/routes/webhooks.routes.js`           |
| Webhooks           | `POST /webhooks/:id/resend`                                  | `src/routes/webhooks.routes.js`           |
| Webhooks           | `GET /webhooks/:id/reveal`                                   | `src/routes/webhooks.routes.js`           |
| Inbound Emails     | `GET /inbound-emails/messages`                               | `src/routes/inbound-emails.routes.js`     |
| Inbound Emails     | `GET /inbound-emails/messages/:id`                           | `src/routes/inbound-emails.routes.js`     |
| Inbound Emails     | `POST /inbound-emails/messages/:id/reply`                    | `src/routes/inbound-emails.routes.js`     |
| Inbound Emails     | `GET /inbound-emails/messages/:id/attachments/:attachmentId` | `src/routes/inbound-emails.routes.js`     |
| Projects           | `POST /account/projects`                                     | `src/routes/projects.routes.js`           |
| Projects           | `GET /account/projects`                                      | `src/routes/projects.routes.js`           |
| Projects           | `GET /account/projects/:id`                                  | `src/routes/projects.routes.js`           |
| Projects           | `DELETE /account/projects/:id`                               | `src/routes/projects.routes.js`           |

Every route here mirrors AutoSend's actual API 1:1 — same path shape, method, and param names as the real endpoint — so what you see in this table is exactly what you'll find in [the API reference](https://docs.autosend.com/api-reference/introduction).

## Contributing

Contributions are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines and our [Code of Conduct](CODE_OF_CONDUCT.md). Found a bug or want a new route added? [Open an issue](https://github.com/autosendhq/autosend-expressjs-example/issues).

Found a security issue? Please report it privately — see [SECURITY.md](SECURITY.md).

## Resources

- [AutoSend Documentation](https://docs.autosend.com)
- [API Reference](https://docs.autosend.com/api-reference/introduction)
- [AutoSend JS SDK](https://www.npmjs.com/package/autosendjs)
- [AutoSend Dashboard](https://autosend.com/dashboard)
- [This repository on GitHub](https://github.com/autosendhq/autosend-expressjs-example)

## License

MIT. See [LICENSE](LICENSE) for details.
