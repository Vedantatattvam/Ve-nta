import type { Request, Response } from "express";
import app from "../server";

export default function handler(req: Request, res: Response) {
  const routeParam = req.query?.route;
  if (typeof routeParam === "string" && routeParam.length > 0 && !req.url.startsWith("/api/")) {
    const cleanRoute = routeParam.replace(/^\/+/, "");
    const searchIdx = req.url.indexOf("?");
    const params = new URLSearchParams(searchIdx >= 0 ? req.url.slice(searchIdx + 1) : "");
    params.delete("route");
    const qs = params.toString();
    req.url = `/api/${cleanRoute}${qs ? `?${qs}` : ""}`;
  }
  return app(req, res);
}
