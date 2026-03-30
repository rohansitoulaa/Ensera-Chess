import type { Express } from "express";
import { registerHealthRoutes } from "./health.js";
import { registerGameRoutes } from "./game.js";

export function registerRoutes(app: Express) {
  registerHealthRoutes(app);
  registerGameRoutes(app);
}
