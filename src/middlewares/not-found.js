import { sendJson } from "../utils/http.js";

// Registered after every router in src/app.js, so it only runs when nothing matched.
function notFound(req, res) {
  sendJson(res, 404, {
    success: false,
    error: { message: `No route for ${req.method} ${req.path}` },
    statusCode: 404,
  });
}

export default notFound;
