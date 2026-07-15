type LogLevel = "INFO" | "WARN" | "ERROR";

export function logger(
  level: LogLevel,
  message: string,
  meta?: unknown
) {
  console[level === "ERROR" ? "error" : "log"](
    `[${new Date().toISOString()}] [${level}] ${message}`,
    meta ?? ""
  );
}