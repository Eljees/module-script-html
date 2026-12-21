import { isModuleScriptHtml } from "./detect.js";

const ONCE_KEY = "module-script-html:once";

let installed = false;

export function installModuleScriptHtml(): void {
  if (typeof window === "undefined") return;
  if (installed) return;
  installed = true;

  window.addEventListener("error", (event) => {
    reloadOnce(event.error ?? event.message);
  });

  window.addEventListener("unhandledrejection", (event) => {
    reloadOnce(event.reason);
  });
}

function reloadOnce(error: unknown): void {
  if (!isModuleScriptHtml(error)) return;
  try {
    if (sessionStorage.getItem(ONCE_KEY)) return;
    sessionStorage.setItem(ONCE_KEY, "1");
  } catch {
    return;
  }
  location.reload();
}

export default installModuleScriptHtml;
