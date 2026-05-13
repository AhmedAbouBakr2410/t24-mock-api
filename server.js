const express = require("express");
const app = express();

app.use(express.json());

// ─── Request Logger ──────────────────────────────────────────────────────────
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

// ─── Routes ──────────────────────────────────────────────────────────────────
const routes = require("./src/routes");
app.use("/api/v1/InstantUpdate", routes);

// ─── Health Check ────────────────────────────────────────────────────────────
app.get("/health", (req, res) => {
  res.json({
    status: "UP",
    service: "T24 Mock API Server",
    timestamp: new Date().toISOString(),
    endpoints: [
      "POST /api/v1/InstantUpdate/AddNewCI",
      "POST /api/v1/InstantUpdate/maintainaccountcycles",
      "POST /api/v1/InstantUpdate/defaultingaccount",
      "POST /api/v1/InstantUpdate/updatedefault",
      "POST /api/v1/InstantUpdate/settledefault",
      "POST /api/v1/InstantUpdate/closeaccount"
    ]
  });
});

// ─── 404 Handler ─────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({
    accept: false,
    status: "ERROR",
    responseCode: "404",
    responseMessage: `Endpoint not found: ${req.method} ${req.path}`
  });
});

// ─── Start ───────────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ T24 Mock API Server running on port ${PORT}`);
  console.log(`📋 Health check: http://localhost:${PORT}/health`);
});
