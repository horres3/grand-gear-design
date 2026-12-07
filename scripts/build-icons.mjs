// Copies icons/*.svg into the iOS asset catalog and converts them to Android VectorDrawables.
// Android conversion needs the `svg2vectordrawable` dev dependency (npm ci).
import { readdirSync, readFileSync, writeFileSync, mkdirSync, rmSync, copyFileSync } from "node:fs";
import { join, dirname, basename } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const icons = readdirSync(join(root, "icons")).filter((f) => f.endsWith(".svg"));

// ---------- iOS: Assets.xcassets/<name>.imageset ----------
const xcassets = join(root, "Sources/GrandGearDesign/Resources/Assets.xcassets");
rmSync(xcassets, { recursive: true, force: true });
mkdirSync(xcassets, { recursive: true });
writeFileSync(join(xcassets, "Contents.json"), JSON.stringify({ info: { author: "xcode", version: 1 } }, null, 2));
for (const file of icons) {
  const name = basename(file, ".svg");
  const dir = join(xcassets, `${name}.imageset`);
  mkdirSync(dir, { recursive: true });
  copyFileSync(join(root, "icons", file), join(dir, file));
  writeFileSync(join(dir, "Contents.json"), JSON.stringify({
    images: [{ filename: file, idiom: "universal" }],
    info: { author: "xcode", version: 1 },
    properties: { "preserves-vector-representation": true, "template-rendering-intent": "template" },
  }, null, 2));
}

// ---------- Android: res/drawable/<name>.xml ----------
const { default: svg2vd } = await import("svg2vectordrawable");
const drawable = join(root, "android/src/main/res/drawable");
rmSync(drawable, { recursive: true, force: true });
mkdirSync(drawable, { recursive: true });
for (const file of icons) {
  const xml = await svg2vd(readFileSync(join(root, "icons", file), "utf8"));
  writeFileSync(join(drawable, `${basename(file, ".svg")}.xml`), xml);
}

console.log(`Icons: ${icons.length} → iOS xcassets + Android drawables`);
