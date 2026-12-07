// Generates Kotlin (Compose) and Swift (SwiftUI) token files from tokens/*.json.
// No dependencies: run with `node scripts/build-tokens.mjs`.
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const tokens = {};
for (const f of readdirSync(join(root, "tokens")).filter((f) => f.endsWith(".json"))) {
  Object.assign(tokens, JSON.parse(readFileSync(join(root, "tokens", f), "utf8")));
}

// Flatten into [{ path: ["color","bg","primary"], type, value }]
const flat = [];
(function walk(node, path) {
  if (node && typeof node === "object" && "$value" in node) {
    flat.push({ path, type: node.$type, value: node.$value });
    return;
  }
  for (const [k, v] of Object.entries(node)) walk(v, [...path, k]);
})(tokens, []);

const byPath = new Map(flat.map((t) => [t.path.join("."), t]));
const resolve = (v) => {
  const m = typeof v === "string" && v.match(/^\{(.+)\}$/);
  if (!m) return v;
  const ref = byPath.get(m[1]);
  if (!ref) throw new Error(`Unknown token reference ${v}`);
  return resolve(ref.value);
};

const camel = (parts) =>
  parts
    .join("-")
    .split(/[-_.]/)
    .map((p, i) => (i === 0 ? p : p[0].toUpperCase() + p.slice(1)))
    .join("");

const groups = {}; // top-level group -> [{ name, type, value }]
for (const t of flat) {
  const [group, ...rest] = t.path;
  (groups[group] ??= []).push({ name: camel(rest), type: t.type, value: resolve(t.value) });
}

const cap = (s) => s[0].toUpperCase() + s.slice(1);
const header = "// AUTO-GENERATED from tokens/*.json by scripts/build-tokens.mjs. Do not edit.\n";

// ---------- Kotlin ----------
let kt = header + "package com.grandgear.design\n\n" +
  "import androidx.compose.ui.graphics.Color\nimport androidx.compose.ui.unit.dp\nimport androidx.compose.ui.unit.sp\n";
for (const [group, items] of Object.entries(groups)) {
  kt += `\nobject GG${cap(group)} {\n`;
  for (const { name, type, value } of items) {
    if (type === "color") kt += `    val ${name} = Color(0xFF${value.replace("#", "").toUpperCase()})\n`;
    else if (group === "fontSize") kt += `    val ${name} = ${value}.sp\n`;
    else kt += `    val ${name} = ${value}.dp\n`;
  }
  kt += "}\n";
}
const ktPath = join(root, "android/src/main/java/com/grandgear/design/GGTokens.kt");
mkdirSync(dirname(ktPath), { recursive: true });
writeFileSync(ktPath, kt);

// ---------- Swift ----------
let sw = header + "import SwiftUI\n";
for (const [group, items] of Object.entries(groups)) {
  sw += `\npublic enum GG${cap(group)} {\n`;
  for (const { name, type, value } of items) {
    if (type === "color") {
      const h = value.replace("#", "");
      const [r, g, b] = [0, 2, 4].map((i) => (parseInt(h.slice(i, i + 2), 16) / 255).toFixed(3));
      sw += `    public static let ${name} = Color(red: ${r}, green: ${g}, blue: ${b})\n`;
    } else sw += `    public static let ${name}: CGFloat = ${value}\n`;
  }
  sw += "}\n";
}
const swPath = join(root, "Sources/GrandGearDesign/GGTokens.swift");
mkdirSync(dirname(swPath), { recursive: true });
writeFileSync(swPath, sw);

console.log(`Tokens: ${flat.length} → ${ktPath.replace(root + "/", "")}, ${swPath.replace(root + "/", "")}`);
