import { Hono } from "hono";
import { cors } from "hono/cors";
import convert from "./routes/convert.js";
import preview from "./routes/preview.js";
import batch from "./routes/batch.js";

const app = new Hono();

// CORS for local development
app.use("*", cors());

// Mount API routes
app.route("/api/convert", convert);
app.route("/api/preview", preview);
app.route("/api/batch", batch);

// Global error handler
app.onError((err, c) => {
  const status = ("status" in err && typeof err.status === "number" ? err.status : 500) as 500;
  console.error(`[${c.req.method}] ${c.req.url}`, err);
  return c.json({ error: err.message || "Internal Server Error" }, status);
});

export default app;
