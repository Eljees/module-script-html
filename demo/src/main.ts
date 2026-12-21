// Stand-in for `import "module-script-html/install"` so the demo works before publish.
// That export is src/install-entry.ts, which calls installModuleScriptHtml from src/install.ts.
import "../../src/install-entry.ts";

const flag = document.querySelector("#flag");
if (flag) {
  const value = sessionStorage.getItem("module-script-html:once") ?? "";
  flag.textContent = "Reload flag: " + value;
}

const button = document.querySelector("#simulate");
button?.addEventListener("click", () => {
  const error = new Error(
    'Failed to load module script: Expected a JavaScript-or-Wasm module script but the server responded with a MIME type of "text/html".',
  );
  // A second click after reload must NOT reload again.
  window.dispatchEvent(new ErrorEvent("error", { error, message: error.message }));
});
