// Day 7 - Employee REST API, Express version.
// Run: npm install && npm run start:express
// (Source-only in this repo until dependencies are installed. The plain Node
// version in server.js exposes exactly the same routes with no install.)
"use strict";

const express = require("express");
const employeeRoutes = require("./src/routes/employeeRoutes");
const { errorHandler, notFound } = require("./src/middleware/errorHandler");

const app = express();
const PORT = Number(process.env.PORT) || 4000;

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.status(200).json({ success: true, status: "ok" });
});
app.use("/api/employees", employeeRoutes);
app.use(notFound);
app.use(errorHandler);

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Employee API (Express) listening on http://localhost:${PORT}`);
  });
}

module.exports = app;
