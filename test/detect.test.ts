import assert from "node:assert/strict";
import { test } from "node:test";
import { isModuleScriptHtml } from "../src/detect.ts";

const CHROME_WASM =
  'Failed to load module script: Expected a JavaScript-or-Wasm module script but the server responded with a MIME type of "text/html".';
const CHROME_JS =
  'Failed to load module script: Expected a JavaScript module script but the server responded with a MIME type of "text/html".';
const FIREFOX =
  'Loading module from “https://example.com/app.js” was blocked because of a disallowed MIME type (“text/html”).';
const SAFARI = "'text/html' is not a valid JavaScript MIME type.";

test("Chrome JavaScript-or-Wasm MIME sentence matches", () => {
  assert.equal(isModuleScriptHtml(new Error(CHROME_WASM)), true);
  assert.equal(isModuleScriptHtml(CHROME_WASM), true);
});

test("Chrome JavaScript module MIME sentence matches", () => {
  assert.equal(isModuleScriptHtml(new Error(CHROME_JS)), true);
  assert.equal(isModuleScriptHtml({ message: CHROME_JS }), true);
});

test("Firefox disallowed MIME sentence matches with a URL", () => {
  assert.equal(isModuleScriptHtml(new Error(FIREFOX)), true);
  assert.equal(
    isModuleScriptHtml(
      'Loading module from "https://cdn.example.net/chunk.js" was blocked because of a disallowed MIME type ("text/html").',
    ),
    true,
  );
});

test("Safari invalid JavaScript MIME sentence matches", () => {
  assert.equal(isModuleScriptHtml(new Error(SAFARI)), true);
  assert.equal(isModuleScriptHtml(SAFARI), true);
});

test("a generic module failure is not enough", () => {
  assert.equal(isModuleScriptHtml(new Error("Failed to load module script")), false);
  assert.equal(
    isModuleScriptHtml(
      new Error("Failed to load module script: Expected a JavaScript module script but the server responded with a MIME type of \"application/javascript\"."),
    ),
    false,
  );
  assert.equal(isModuleScriptHtml(new Error("Importing a module script failed")), false);
  assert.equal(isModuleScriptHtml(new Error("Loading chunk 1 failed.")), false);
  assert.equal(isModuleScriptHtml("text/html"), false);
  assert.equal(
    isModuleScriptHtml("'text/plain' is not a valid JavaScript MIME type."),
    false,
  );
  assert.equal(isModuleScriptHtml({ name: "TypeError", message: "x" }), false);
});
