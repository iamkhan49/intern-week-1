// Day 7 - Employee REST API, zero-dependency version (plain node:http).
// Run: node server.js        (no npm install needed)
// The Express version of the same API is in app-express.js; both share the
// service/model/validation layers under src/.
"use strict";

const http = require("node:http");
const employeeService = require("./src/services/employeeService");
const { HttpError } = require("./src/utils/httpError");

const PORT = Number(process.env.PORT) || 4000;

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(body);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", () => {
      const raw = Buffer.concat(chunks).toString("utf8").trim();
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new HttpError(400, "Request body must be valid JSON"));
      }
    });
    req.on("error", reject);
  });
}

async function handleRequest(req, res) {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  const path = url.pathname.replace(/\/+$/, "") || "/";
  const employeeIdMatch = path.match(/^\/api\/employees\/(\d+)$/);

  try {
    if (req.method === "GET" && path === "/api/health") {
      return sendJson(res, 200, { success: true, status: "ok" });
    }
    if (req.method === "GET" && path === "/api/employees") {
      const data = employeeService.listEmployees({
        search: url.searchParams.get("search") || "",
        department: url.searchParams.get("department") || "",
      });
      return sendJson(res, 200, { success: true, count: data.length, data });
    }
    if (req.method === "GET" && employeeIdMatch) {
      const data = employeeService.getEmployee(Number(employeeIdMatch[1]));
      return sendJson(res, 200, { success: true, data });
    }
    if (req.method === "POST" && path === "/api/employees") {
      const data = employeeService.createEmployee(await readJsonBody(req));
      return sendJson(res, 201, { success: true, data });
    }
    if (req.method === "PUT" && employeeIdMatch) {
      const data = employeeService.updateEmployee(
        Number(employeeIdMatch[1]),
        await readJsonBody(req)
      );
      return sendJson(res, 200, { success: true, data });
    }
    if (req.method === "DELETE" && employeeIdMatch) {
      employeeService.deleteEmployee(Number(employeeIdMatch[1]));
      return sendJson(res, 200, { success: true, message: "Employee deleted" });
    }
    return sendJson(res, 404, { success: false, message: `Route not found: ${req.method} ${path}` });
  } catch (error) {
    const status = error instanceof HttpError ? error.status : 500;
    if (status === 500) console.error(error);
    return sendJson(res, status, {
      success: false,
      message: status === 500 ? "Internal server error" : error.message,
    });
  }
}

const server = http.createServer((req, res) => {
  handleRequest(req, res);
});

if (require.main === module) {
  server.listen(PORT, () => {
    console.log(`Employee API (plain Node) listening on http://localhost:${PORT}`);
    console.log(`Health check: http://localhost:${PORT}/api/health`);
  });
}

module.exports = server;
