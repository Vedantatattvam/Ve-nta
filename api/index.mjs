import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const serverModule = require("./_server.cjs");
const app = serverModule.default || serverModule;

export default function handler(req, res) {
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
