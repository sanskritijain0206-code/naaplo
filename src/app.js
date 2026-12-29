// Builds the Express app. It does not start listening, so tests can use it too.
import path from "node:path";
import express from "express";

const publicFolder = path.join(import.meta.dirname, "..", "public");

const app = express();

// Don't tell visitors which framework we use.
app.disable("x-powered-by");

// Send the files in public/ (HTML, CSS, browser JavaScript) as they are.
app.use(express.static(publicFolder));

// Health check: shows that the server is running.
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// Reached only when nothing above has answered.
app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

// Express knows this is the error handler because it has four parameters.
app.use((err, req, res, next) => {
  console.error(err);
  if (res.headersSent) return next(err);
  res.status(500).json({ error: "Something went wrong. Please try again." });
});

export default app;
