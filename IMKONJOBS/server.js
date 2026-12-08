import "dotenv/config";
import express from "express";
import helmet from "helmet";
import cors from "cors";
import rateLimit from "express-rate-limit";
import path from "node:path";
import { fileURLToPath } from "node:url";
import jobsRouter from "./src/jobs.js";
import authRouter from "./src/auth.js";
import applicationsRouter from "./src/applications.js";
import employerRouter from "./src/employer.js";
import adminRouter from "./src/admin.js";
import profileRouter from "./src/profile.js";
import currencyRouter from "./src/currency.js";
import candidateRouter from "./src/candidate.js";
import cvsRouter from "./src/cvs.js";
import { pool } from "./src/db.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: process.env.CORS_ORIGIN?.split(",") ?? true, credentials: true}));
app.use(express.json({ limit: "4mb" }));
app.use("/api", rateLimit({ windowMs: 15 * 60 * 1000, limit: 300 }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/health", async (_req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ status: "ok", database: "connected", service: "IMKONJOBS API" });
  } catch {
    res.status(503).json({ status: "degraded", database: "unavailable" });
  }
});
app.use("/api/jobs", jobsRouter);
app.use("/api/auth", authRouter);
app.use("/api/applications", applicationsRouter);
app.use("/api/employer", employerRouter);
app.use("/api/admin", adminRouter);
app.use("/api/profile", profileRouter);
app.use("/api/currency", currencyRouter);
app.use("/api/candidate", candidateRouter);
app.use("/api/candidate/cvs", cvsRouter);

app.get("*", (_req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));
const port = Number(process.env.PORT || 3000);
app.listen(port, () => console.log(`IMKONJOBS running at http://localhost:${port}`));
