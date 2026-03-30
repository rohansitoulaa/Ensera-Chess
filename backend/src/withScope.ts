import type { Request, Response, NextFunction } from "express";
import { assertPluginScope, type PluginScope } from "@ensera/plugin-backend";

type ScopeHandler = (
  instanceId: string,
  scope: PluginScope,
  req: Request,
  res: Response,
) => unknown | Promise<unknown>;

/**
 * Like withInstanceOnly but also passes the full PluginScope (userId etc.).
 * Needed because the bundled tgz doesn't export withInstanceScope.
 */
export function withScope(handler: ScopeHandler) {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const scope = assertPluginScope(req);
      const instanceId =
        (scope as any).taskScopeId?.trim() || scope.instanceId;
      await handler(instanceId, scope, req, res);
    } catch (e) {
      next(e);
    }
  };
}
