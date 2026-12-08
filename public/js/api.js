export const DEMO = new URLSearchParams(location.search).get("demo") === "1";
let demoModule;
let viewEpoch = 0;
export const beginView = () => {
  viewEpoch++;
};
export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}
export async function api(path, { method = "GET", body } = {}) {
  const epoch = viewEpoch;
  const current = (data) => {
    if (epoch !== viewEpoch)
      throw new ApiError("A newer page has opened.", 499);
    return data;
  };
  if (DEMO) {
    demoModule ||= import("./demo.js");
    return current(
      await (await demoModule).demoRequest(path, { method, body }),
    );
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch("/api/" + path, {
      method,
      credentials: "same-origin",
      signal: controller.signal,
      headers:
        body instanceof FormData
          ? {}
          : body
            ? { "Content-Type": "application/json" }
            : {},
      body:
        body instanceof FormData
          ? body
          : body
            ? JSON.stringify(body)
            : undefined,
    });
    const contentType = response.headers.get("content-type") || "";
    if (!contentType.includes("application/json"))
      throw new ApiError(
        "The campus service is unavailable. Please try again later.",
        response.status || 503,
      );
    const data = await response.json();
    if (!response.ok)
      throw new ApiError(
        data.message || "The request could not be completed.",
        response.status,
      );
    return current(data);
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(
      error.name === "AbortError"
        ? "The request timed out. Your changes were not confirmed. Please try again."
        : "Could not reach the campus service. Check your connection and try again.",
      503,
    );
  } finally {
    clearTimeout(timer);
  }
}
