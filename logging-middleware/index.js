import fetch from "node-fetch";

const TEST_LOG_URL = "http://20.244.56.144/evaluation-service/logs";

let _token = null;

export function setToken(token) {
  _token = token;
}

function validate(stack, level, pkg) {
  const allowedStacks = ["backend", "frontend"];
  const allowedLevels = ["debug", "info", "warn", "error", "fatal"];
  const allowedPackagesBackend = [
    "cache",
    "controller",
    "cron_job",
    "db",
    "domain",
    "handler",
    "repository",
    "route",
    "service",
  ];
  const allowedPackagesFrontend = ["api"];

  if (!allowedStacks.includes(stack)) throw new Error("invalid stack");
  if (!allowedLevels.includes(level)) throw new Error("invalid level");
  if (stack === "backend" && !allowedPackagesBackend.includes(pkg))
    throw new Error("invalid package for backend");
  if (stack === "frontend" && !allowedPackagesFrontend.includes(pkg))
    throw new Error("invalid package for frontend");
}

export async function log(stack, level, pkg, message) {
  try {
    validate(stack, level, pkg);
  } catch (err) {
    console.error("Logging validation failed:", err.message);
    return;
  }

  if (!_token) {
    console.warn("[Logging] token missing — skipping remote log. Message:", message);
    return;
  }

  try {
    const res = await fetch(TEST_LOG_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${_token}`,
      },
      body: JSON.stringify({ stack, level, package: pkg, message }),
    });

    if (!res.ok) {
      console.warn("[Logging] remote log failed:", res.status, await res.text());
    } else {
      console.log(`[Logging] success: ${stack} ${level} ${pkg} - ${message}`);
    }
  } catch (err) {
    console.error("[Logging] request error:", err.message);
  }
}

export function expressMiddleware() {
  return (req, res, next) => {
    const start = Date.now();
    res.on("finish", () => {
      const ms = Date.now() - start;
      log("backend", "info", "route", `${req.method} ${req.originalUrl} (${res.statusCode}, ${ms}ms)`);
    });
    next();
  };
}
