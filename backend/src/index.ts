import "dotenv/config";
import express from "express";
import {
  pluginAuth,
  pluginErrorHandler,
  forbidClientInstanceId,
} from "@ensera/plugin-backend";
import { registerRoutes } from "./routes/index.js";

const app = express();

app.use((req, res, next) => {
  const origin = req.header("origin");
  if (origin) res.header("Access-Control-Allow-Origin", origin);
  res.header("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,DELETE,OPTIONS");
  res.header(
    "Access-Control-Allow-Headers",
    "Content-Type,Authorization,X-Request-Id,X-Ensera-Plugin,X-Ensera-Instance,X-Ensera-SDK",
  );
  res.header("Access-Control-Allow-Credentials", "true");
  if (req.method === "OPTIONS") return res.sendStatus(204) as any;
  next();
});

app.use(express.json({ limit: "1mb" }));
app.use(forbidClientInstanceId());

app.use(
  pluginAuth({
    secrets: getPluginJwtSecrets(),
    issuer: process.env.PLUGIN_JWT_ISSUER?.trim() || undefined,
    audience: process.env.PLUGIN_JWT_AUDIENCE?.trim() || undefined,
    clockToleranceSec: 30,
    devMode: process.env.DEV_MODE === "true",
    devScope: { featureSlug: "ensera-chess" },
  }),
);

registerRoutes(app);

app.use(pluginErrorHandler());

const port = Number(process.env.PORT ?? process.env.BACKEND_PORT ?? 8011);
app.listen(port, () => {
  console.log(`[chess-backend] listening on :${port}`);
});

function getPluginJwtSecrets(): string[] {
  const multi = (process.env.PLUGIN_JWT_SECRETS ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  if (multi.length) return multi;

  const single = process.env.PLUGIN_JWT_SECRET?.trim();
  if (single) return [single];

  if (process.env.DEV_MODE === "true") return ["dev-placeholder-secret"];

  throw new Error(
    "Missing PLUGIN_JWT_SECRET(S). Set PLUGIN_JWT_SECRET or PLUGIN_JWT_SECRETS (comma-separated).",
  );
}
