// Generates generated/android/Palette.kt (libGDX) and generated/ios/Palette.swift (UIKit) from tokens/*.json.
// Output contains no comments: both app repos forbid them. Run: node scripts/build-tokens.mjs [--check]
import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const check = process.argv.includes("--check");

const tokens = {};
for (const f of readdirSync(join(root, "tokens")).filter((f) => f.endsWith(".json")).sort()) {
  Object.assign(tokens, JSON.parse(readFileSync(join(root, "tokens", f), "utf8")));
}

const flat = [];
(function walk(node, path) {
  if (node && typeof node === "object" && "$value" in node) {
    flat.push({ path, name: path[path.length - 1], type: node.$type, value: node.$value, alpha: node.$extensions?.alpha });
    return;
  }
  for (const [k, v] of Object.entries(node)) if (!k.startsWith("$")) walk(v, [...path, k]);
})(tokens, []);

const names = new Set();
for (const t of flat) {
  if (names.has(t.name)) throw new Error(`Duplicate token name: ${t.name}`);
  names.add(t.name);
}

const byPath = new Map(flat.map((t) => [t.path.join("."), t]));
const refOf = (v) => (typeof v === "string" && v.match(/^\{(.+)\}$/)?.[1]) || null;
for (const t of flat) {
  const ref = refOf(t.value);
  if (ref && !byPath.has(ref)) throw new Error(`Unknown reference ${t.value} in ${t.path.join(".")}`);
}

const colors = flat.filter((t) => t.type === "color");
const numbers = flat.filter((t) => t.type === "number");
const hex = (v) => v.replace("#", "").toUpperCase();
const num = (v) => (Number.isInteger(v) ? `${v}` : `${v}`);

let kt = "package com.grandgear.gg\n\nimport com.badlogic.gdx.graphics.Color\n\nobject Palette {\n";
for (const t of colors) {
  const ref = refOf(t.value);
  const base = ref ? byPath.get(ref).name : null;
  if (t.alpha !== undefined) kt += `    val ${t.name}: Color = Color(${base}).apply { a = ${t.alpha}f }\n`;
  else if (base) kt += `    val ${t.name}: Color = ${base}\n`;
  else kt += `    val ${t.name}: Color = Color.valueOf("${hex(t.value)}")\n`;
}
kt += "}\n\nobject UiMetrics {\n";
for (const t of numbers) kt += `    const val ${t.name} = ${num(t.value)}f\n`;
kt += "}\n";

let sw = "import UIKit\n\nenum Palette {\n";
for (const t of colors) {
  const ref = refOf(t.value);
  const base = ref ? byPath.get(ref).name : null;
  if (t.alpha !== undefined) sw += `    static let ${t.name} = ${base}.withAlphaComponent(${t.alpha})\n`;
  else if (base) sw += `    static let ${t.name} = ${base}\n`;
  else sw += `    static let ${t.name} = UIColor(hex: "${hex(t.value)}")\n`;
}
sw += "}\n\nenum UiMetrics {\n";
for (const t of numbers) sw += `    static let ${t.name}: CGFloat = ${num(t.value)}\n`;
sw += "}\n";

const outputs = [
  [join(root, "generated/android/Palette.kt"), kt],
  [join(root, "generated/ios/Palette.swift"), sw],
];

let stale = false;
for (const [path, content] of outputs) {
  if (check) {
    if (!existsSync(path) || readFileSync(path, "utf8") !== content) {
      console.error(`Out of date: ${path.replace(root + "/", "")}. Run npm run build and commit.`);
      stale = true;
    }
  } else {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, content);
  }
}
if (stale) process.exit(1);
console.log(`${check ? "Checked" : "Generated"}: ${colors.length} colors, ${numbers.length} metrics`);
