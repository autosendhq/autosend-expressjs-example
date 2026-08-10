import express from "express";
import { buildRouter, resourceNames } from "./routes/index.js";
import notFound from "./middlewares/not-found.js";
import errorHandler from "./middlewares/error-handler.js";

const app = express();

// Query values stay flat strings (or an array of strings for a key repeated in
// the query string, e.g. ?tag=a&tag=b) instead of being expanded into nested
// objects. toQueryString in src/utils/http.js forwards both shapes upstream.
app.set("query parser", "simple");
app.disable("x-powered-by");

// 5mb cap. Over it, the parser raises a 413 that src/middlewares/error-handler.js
// reports in the same envelope as every other error.
app.use(express.json({ limit: "5mb" }));

// express.json() only runs for a JSON Content-Type and leaves req.body
// undefined otherwise. Controllers call JSON.stringify(req.body) unguarded, so
// a POST sent without the header would forward the literal `undefined`.
app.use((req, res, next) => {
  if (req.body === undefined) req.body = {};
  next();
});

app.get("/", (req, res) => {
  res.json({
    name: "AutoSend Express.js example server",
    resources: resourceNames,
    docs: "See README.md for the full list of routes, methods, and request bodies.",
  });
});

app.use(buildRouter());

// Order matters: notFound only runs when no route above matched, and
// errorHandler must be last so every earlier layer can hand it an error.
app.use(notFound);
app.use(errorHandler);

export default app;
