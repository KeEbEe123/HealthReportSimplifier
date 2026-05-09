require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");

const reportsRouter = require("./routes/reports");

async function createApp() {
  const app = express();
  app.use(cors({ origin: "http://localhost:3000" }));
  app.use(express.json());

  const mongoUri = process.env.MONGODB_URI || "mongodb://localhost:27017";
  const dbName = process.env.MONGODB_DB || "health_reports";
  const client = new MongoClient(mongoUri);
  await client.connect();
  const db = client.db(dbName);

  app.use((req, _res, next) => {
    req.db = db;
    next();
  });

  app.use("/api", reportsRouter);

  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  return app;
}

createApp()
  .then((app) => {
    const port = process.env.PORT || 5000;
    app.listen(port, () => {
      console.log(`Server listening on :${port}`);
    });
  })
  .catch((err) => {
    console.error("Failed to start server:", err);
    process.exit(1);
  });
