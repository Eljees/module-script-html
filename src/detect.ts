/** Stable substrings from browser MIME errors when a module script is served as HTML. */
export const MODULE_SCRIPT_HTML_MARKERS = [
  "Failed to load module script",
  "was blocked because of a disallowed MIME type",
  "is not a valid JavaScript MIME type",
] as const;

function readMessage(error: unknown): string {
  if (typeof error === "string") return error;
  if (typeof error === "object" && error !== null && "message" in error) {
    const message = (error as { message: unknown }).message;
    if (typeof message === "string") return message;
  }
  return "";
}

function matchesMessage(error: unknown): boolean {
  const message = readMessage(error);
  if (!message.includes("text/html")) return false;
  return MODULE_SCRIPT_HTML_MARKERS.some((marker) => message.includes(marker));
}

export function isModuleScriptHtml(error: unknown): boolean {
  if (matchesMessage(error)) return true;
  if (typeof error !== "object" || error === null) return false;
  return (
    ("error" in error && matchesMessage(error.error)) ||
    ("reason" in error && matchesMessage(error.reason))
  );
}
