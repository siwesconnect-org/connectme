import express from "express";
import cors from "cors";
import { getAllowedOrigins } from "./lib/env.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import authRouter from "./students/auth.routes.js";
import organizationRouter from "./organizations/auth.routes.js";

const app = express();
const allowedOrigins = getAllowedOrigins();

app.use(
  cors({
    origin: allowedOrigins.length === 1 ? allowedOrigins[0] : allowedOrigins,
    credentials: true,
  })
);
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ message: "SIWES Connect API" });
});

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.use("/api/auth", authRouter);
app.use("/api/auth/organization", organizationRouter);

app.use((_req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.use(errorHandler);

export default app;
