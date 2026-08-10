# Contributing

Thanks for your interest in contributing to the AutoSend Express.js examples. Contributions that add new routes, fix bugs, or improve clarity are all welcome.

By participating in this project, you agree to abide by our [Code of Conduct](CODE_OF_CONDUCT.md).

## Issues

- Search [existing issues](https://github.com/autosendhq/autosend-expressjs-example/issues) before opening a new one
- For bugs, include a clear description and steps to reproduce
- For new routes, open an issue first to discuss before building

## Pull Requests

- Fork the repo and create a branch: `git checkout -b feat/your-route-name`
- Keep PRs focused — one route or fix per PR
- Link the related issue in your PR description
- Run `npm start` and hit the new route with `curl` before submitting to confirm it works end-to-end

## Architecture

This project is a layered Express API (see the "Architecture" section in [README.md](README.md) for the full request flow). Each layer has exactly one job:

- **`src/routes/*.routes.js`** — an `express.Router()` mapping `METHOD /path` to a controller function. No logic.
- **`src/routes/index.js`** — mounts each resource router at its base path.
- **`src/controllers/*.controller.js`** — reads `req.params`/`req.query`/`req.body`, calls a service, sends the response with `sendResult`. No AutoSend-calling logic here.
- **`src/services/autosend.service.js`** — the only place that talks to AutoSend (SDK client + raw REST client). All business/integration logic lives here.
- **`src/middlewares/`** — cross-cutting concerns (`asyncHandler`, `errorHandler`, `notFound`).
- **`src/utils/`** — helpers shared across layers (`http.js`).

## Adding a new route

1. Find the resource and route in the [API Reference](https://docs.autosend.com/api-reference/introduction).
2. If `src/controllers/<resource>.controller.js` doesn't exist yet, create it. Prefer the SDK: if [`autosendjs`](https://www.npmjs.com/package/autosendjs) already has a method for the route, call it via `autosend.sdk()` from `src/services/autosend.service.js`. Otherwise use `autosend.rest(path, options)` from the same module to hit the REST API directly with the project-level key. If the route is account-scoped (it manages data across the whole account rather than within one project, currently only `/account/projects`), use `autosend.accountRest(path, options)` instead, which authenticates with `AUTOSEND_ACCOUNT_API_KEY`.
3. Add a one-line comment above the controller function with the **full** HTTP route, e.g. `// POST /contact-lists` — not the path relative to the router's mount point. Add a short parenthetical note only when something about the route needs calling out, e.g. `// GET /account/projects (account-level key)`.
4. Wrap the controller in `asyncHandler` (from `src/middlewares/async-handler.js`) and respond with `sendResult(res, result)` (from `src/utils/http.js`) so the HTTP status always matches the API's own `statusCode`. Never `throw` to the client — `asyncHandler` routes a rejection to `errorHandler` for you.
5. **Encode every path param.** Wrap anything from `req.params` in `encodeURIComponent` before it goes into a path — including params handed to SDK methods, which interpolate them the same way. Bind it once at the top of the handler:

   ```js
   exports.get = asyncHandler(async (req, res) => {
     const id = encodeURIComponent(req.params.id);
     const result = await autosend.rest(`templates/${id}`);
     sendResult(res, result);
   });
   ```

   Skipping the encoding lets an encoded slash escape the endpoint and reach arbitrary paths on the API host with your key attached.
6. If the route accepts query filters, pass them through with `` `path${toQueryString(req.query)}` `` rather than dropping `req.query`.
7. If `src/routes/<resource>.routes.js` doesn't exist yet, create it as an `express.Router()`, export it with `module.exports = router`, and register it in `RESOURCES` in `src/routes/index.js` with the `basePath` it should mount at. Register the route with `router.<method>(path, controller.<fn>)`.
8. **Paths in a routes file are relative to the mount point.** A router mounted at `/contacts` registers `router.get("/:id", ...)`, not `router.get("/contacts/:id", ...)`.
9. **Route ordering matters**: static paths (e.g. `/search`) must be registered before a dynamic param at the same depth (e.g. `/:id`), or Express will match the param route first. Check the resource's other routes for the pattern.
10. Add a row for the route to the coverage table in [README.md](README.md).
11. If you're adding a route for something the SDK just added support for, migrate the existing REST call in the controller to `autosend.sdk()` rather than keeping both.

## Code style

- Keep each layer's responsibility separate. Don't call `autosend.rest()`/`autosend.sdk()` from a routes file, and don't read `req` in the service layer.
- Never interpolate a raw `req.params` value into a path. Always `encodeURIComponent` it first — see step 5 above.
- No `console.log` in controllers, services, or routes. The HTTP response is the output. `src/middlewares/error-handler.js` is the only place that logs.
- Keep the dependency list small. `express`, `autosendjs`, and `dotenv` are the only runtime dependencies — reach for a built-in before adding a fourth.

## Resources

- [AutoSend Documentation](https://docs.autosend.com)
- [API Reference](https://docs.autosend.com/api-reference/introduction)
- [AutoSend JS SDK](https://www.npmjs.com/package/autosendjs)
- [AutoSend Dashboard](https://autosend.com/dashboard)
