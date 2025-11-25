import fs from "node:fs";
import path from "node:path";

/**
 * Expected JSON (extend as needed):
 * {
 *   "primary": "#3B82F6",
 *   "onPrimary": "#FFFFFF",
 *   "radius": 8,
 *   "ring": "#3B82F6",
 *   "border": "#E5E7EB",
 *   "input": "#E5E7EB",
 *   "muted": "#F1F5F9",
 *   "mutedForeground": "#64748B",
 *   "dark": { ... optional dark overrides ... }
 * }
 */

const TOKENS_PATH = path.resolve("design/figma-button.tokens.json");

// Update this to your actual global css path
// Common options: "app/globals.css", "styles/globals.css", "src/index.css"
const GLOBAL_CSS_PATH = path.resolve("app/globals.css");

const START = "/* @tokens start (auto-generated) */";
const END   = "/* @tokens end */";

function toNumber(x) {
  const n = Number(x);
  return Number.isFinite(n) ? n : null;
}

function hexToHsl(hex) {
  // Normalize #RGB -> #RRGGBB
  let h = hex.replace("#", "").trim();
  if (h.length === 3) h = h.split("").map(c => c + c).join("");
  const bigint = parseInt(h, 16);
  if (Number.isNaN(bigint)) return null;
  const r = ((bigint >> 16) & 255) / 255;
  const g = ((bigint >> 8) & 255) / 255;
  const b = (bigint & 255) / 255;

  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let hDeg, s, l = (max + min) / 2;

  if (max === min) {
    hDeg = 0; s = 0;
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: hDeg = (g - b) / d + (g < b ? 6 : 0); break;
      case g: hDeg = (b - r) / d + 2; break;
      default: hDeg = (r - g) / d + 4; break;
    }
    hDeg *= 60;
  }
  return `${Math.round(hDeg)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
}

function normalizeToHslSpace(value) {
  if (typeof value !== "string") return null;
  const v = value.trim();

  // Already "hsl(…)" -> extract inner
  const hslMatch = v.match(/^hsl\(\s*([\d.]+)\s*,\s*([\d.]+)%\s*,\s*([\d.]+)%\s*\)$/i);
  if (hslMatch) {
    const [, h, s, l] = hslMatch;
    return `${Math.round(+h)} ${Math.round(+s)}% ${Math.round(+l)}%`;
  }

  // Space-separated "H S% L%" already
  const spaceHsl = v.match(/^([\d.]+)\s+([\d.]+)%\s+([\d.]+)%$/);
  if (spaceHsl) return `${Math.round(+spaceHsl[1])} ${Math.round(+spaceHsl[2])}% ${Math.round(+spaceHsl[3])}%`;

  // HEX -> H S% L%
  const hex = v.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (hex) return hexToHsl(v);

  return null; // not a color
}

function buildCssBlocks(tokens) {
  const map = {
    "--primary": tokens.primary,
    "--primary-foreground": tokens.onPrimary ?? tokens.primaryForeground,
    "--ring": tokens.ring ?? tokens.primary,
    "--border": tokens.border,
    "--input": tokens.input,
    "--muted": tokens.muted,
    "--muted-foreground": tokens.mutedForeground,
    // app/base (optional; set if present)
    "--background": tokens.background,
    "--foreground": tokens.foreground,
  };

  const rootLines = [];
  for (const [cssVar, srcVal] of Object.entries(map)) {
    if (srcVal == null) continue;
    const color = normalizeToHslSpace(String(srcVal));
    if (color) {
      rootLines.push(`  ${cssVar}: ${color};`);
      continue;
    }
    const maybePx = toNumber(srcVal);
    if (cssVar === "--radius" || (typeof srcVal === "number")) {
      // handled below; radius not in map
      continue;
    }
  }

  // radius
  if (tokens.radius != null) {
    const r = toNumber(tokens.radius);
    if (r != null) rootLines.push(`  --radius: ${r}px;`);
  }

  const rootBlock = `:root {\n${rootLines.join("\n")}\n}`;

  // Dark block (optional)
  let darkBlock = "";
  if (tokens.dark && typeof tokens.dark === "object") {
    const d = tokens.dark;
    const darkMap = {
      "--primary": d.primary ?? map["--primary"],
      "--primary-foreground": d.onPrimary ?? d.primaryForeground ?? map["--primary-foreground"],
      "--ring": d.ring ?? d.primary ?? map["--ring"],
      "--border": d.border ?? map["--border"],
      "--input": d.input ?? map["--input"],
      "--muted": d.muted ?? map["--muted"],
      "--muted-foreground": d.mutedForeground ?? map["--muted-foreground"],
      "--background": d.background ?? map["--background"],
      "--foreground": d.foreground ?? map["--foreground"],
      "--radius": d.radius ?? tokens.radius,
    };
    const darkLines = [];
    for (const [cssVar, srcVal] of Object.entries(darkMap)) {
      if (srcVal == null) continue;
      if (cssVar === "--radius") {
        const r = toNumber(srcVal);
        if (r != null) darkLines.push(`  --radius: ${r}px;`);
        continue;
      }
      const color = normalizeToHslSpace(String(srcVal));
      if (color) darkLines.push(`  ${cssVar}: ${color};`);
    }
    if (darkLines.length) {
      darkBlock = `\n\n.dark {\n${darkLines.join("\n")}\n}`;
    }
  }

  return `${START}\n${rootBlock}${darkBlock}\n${END}`;
}

function injectIntoCss(cssPath, block) {
  let css = fs.existsSync(cssPath) ? fs.readFileSync(cssPath, "utf8") : "";
  if (!css.includes("@tailwind base")) {
    css = `@tailwind base;\n@tailwind components;\n@tailwind utilities;\n\n${css}`;
  }
  const startIdx = css.indexOf(START);
  const endIdx = css.indexOf(END);

  if (startIdx !== -1 && endIdx !== -1 && endIdx > startIdx) {
    const before = css.slice(0, startIdx);
    const after = css.slice(endIdx + END.length);
    css = `${before}${block}${after}`;
  } else {
    css = `${css.trim()}\n\n${block}\n`;
  }
  fs.writeFileSync(cssPath, css, "utf8");
}

function main() {
  if (!fs.existsSync(TOKENS_PATH)) {
    console.error(`❌ Tokens file not found at ${TOKENS_PATH}`);
    process.exit(1);
  }
  const tokens = JSON.parse(fs.readFileSync(TOKENS_PATH, "utf8"));
  const cssBlock = buildCssBlocks(tokens);
  injectIntoCss(GLOBAL_CSS_PATH, cssBlock);
  console.log(`✅ Synced tokens from ${TOKENS_PATH} into ${GLOBAL_CSS_PATH}`);
}

main();
