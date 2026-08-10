import config from "./src/config/index.js";
import app from "./src/app.js";

const server = app.listen(config.port, () => {
  console.log(
    `AutoSend example server listening on http://localhost:${config.port}`
  );
});

function shutdown(signal) {
  console.log(`${signal} received, shutting down`);
  server.close(() => process.exit(0));
}

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));

export default server;
