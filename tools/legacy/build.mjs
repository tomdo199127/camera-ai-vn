// Tạo bản JS / CSS cho trình duyệt cũ: tivi Samsung Tizen 2019 (Chromium 63), tivi / TV box đời cũ.
// web.py tự chọn static/legacy/* khi trình duyệt là Chrome < 80 (xem legacy_browser trong web.py).
// Chạy lại mỗi lần sửa static/app.js, style.css, login.css:  cd tools/legacy && npm i && npm run build
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { transformSync } from "esbuild";
import { transform as cssTransform } from "lightningcss";

const STATIC = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "static");
const OUT = join(STATIC, "legacy");
const CHROME = 63;
mkdirSync(OUT, { recursive: true });

// ---------- CSS ----------
function buildCss(name) {
  const src = readFileSync(join(STATIC, name));
  let { code, warnings } = cssTransform({
    filename: name, code: src, minify: false,
    targets: { chrome: CHROME << 16 },
  });
  for (const w of warnings) console.warn(`${name}: ${w.message}`);
  code = code.toString();
  // gap của lưới (grid) ở Chromium 63 tên là grid-gap; gap của flex thì không có -> legacy.js bù bằng margin
  code = code.replace(/(^|[;{\s])(row-|column-)?gap(\s*:\s*)([^;}]+)/g,
    (m, pre, kind = "", colon, val) => `${pre}grid-${kind}gap${colon}${val};${kind}gap${colon}${val}`);
  // :is() (Chrome 88): Lightning CSS không tự tách khi lồng trong selector phức tạp -> tách thành danh sách
  code = code.replace(/([^{}]*:is\([^{}]*)\{/g, (m, prelude) => prelude.match(/^\s*/)[0] + expandIs(prelude.trim()) + " {");
  return code;
}

function splitTop(s) {  // tách theo dấu phẩy ở cấp ngoài cùng
  const out = []; let depth = 0, cur = "";
  for (const ch of s) {
    if (ch === "(" || ch === "[") depth++;
    if (ch === ")" || ch === "]") depth--;
    if (ch === "," && depth === 0) { out.push(cur.trim()); cur = ""; } else cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

function expandIs(prelude) {
  const lead = prelude.match(/^\s*/)[0];
  let list = splitTop(prelude);
  for (let guard = 0; guard < 20 && list.some((x) => x.includes(":is(")); guard++) {
    list = list.flatMap((sel) => {
      const i = sel.indexOf(":is(");
      if (i < 0) return [sel];
      let depth = 0, j = i + 3;
      for (; j < sel.length; j++) {
        if (sel[j] === "(") depth++;
        else if (sel[j] === ")" && --depth === 0) break;
      }
      return splitTop(sel.slice(i + 4, j)).map((arg) => sel.slice(0, i) + arg + sel.slice(j + 1));
    });
  }
  return lead + list.join(", ");
}

// Đọc các luật có gap / aspect-ratio (kèm @media bao ngoài) để legacy.js bù lúc chạy
function collect(css) {
  const gaps = [], ratios = [];
  const stack = [];  // prelude của các khối đang mở
  let i = 0, start = 0;
  while (i < css.length) {
    const c = css[i];
    if (c === "/" && css[i + 1] === "*") { i = css.indexOf("*/", i + 2) + 2; start = i; continue; }
    if (c === "{") {
      const prelude = css.slice(start, i).trim();
      if (prelude.startsWith("@")) { stack.push(prelude); start = ++i; continue; }
      const end = css.indexOf("}", i);
      const body = css.slice(i + 1, end);
      const media = stack.filter((p) => p.startsWith("@media")).map((p) => p.slice(6).trim()).join(" and ");
      const inOther = stack.some((p) => !p.startsWith("@media"));
      if (!inOther) {
        const decl = {};
        for (const d of body.split(";")) {
          const k = d.indexOf(":");
          if (k > 0) decl[d.slice(0, k).trim()] = d.slice(k + 1).trim();
        }
        if (decl.gap || decl["row-gap"] || decl["column-gap"]) {
          const [r, c2] = (decl.gap || "").split(/\s+(?![^(]*\))/);
          gaps.push([media, prelude, decl["row-gap"] || r || "0", decl["column-gap"] || c2 || r || "0"]);
        }
        if (decl["aspect-ratio"]) {
          const v = decl["aspect-ratio"];
          const m = v.match(/^([\d.]+)\s*(?:\/\s*([\d.]+))?$/);
          ratios.push([media, prelude, m ? +m[1] / (m[2] ? +m[2] : 1) : 0]);  // 0 = auto
        }
      }
      i = end + 1; start = i; continue;
    }
    if (c === "}") { stack.pop(); start = ++i; continue; }
    if (c === ";" && stack.length >= 0 && css.slice(start, i).trim().startsWith("@")) { start = ++i; continue; }
    i++;
  }
  return { gaps, ratios };
}

const styleCss = buildCss("style.css");
writeFileSync(join(OUT, "style.css"), styleCss);
const loginCss = buildCss("login.css");
writeFileSync(join(OUT, "login.css"), loginCss);
const fixes = collect(styleCss);
const loginFixes = collect(loginCss);

// ---------- JS ----------
const shim = readFileSync(join(dirname(fileURLToPath(import.meta.url)), "shim.js"), "utf8");
const shimFor = (f) => shim.replace("/*FIXES*/null", JSON.stringify(f));
function js(code, name) {
  const r = transformSync(code, { loader: "js", target: `chrome${CHROME}`, sourcefile: name, legalComments: "none" });
  for (const w of r.warnings) console.warn(`${name}: ${w.text}`);
  return r.code;
}
const app = readFileSync(join(STATIC, "app.js"), "utf8");
writeFileSync(join(OUT, "app.js"), js(shimFor(fixes), "shim.js") + "\n" + js(app, "app.js"));
writeFileSync(join(OUT, "login.js"), js(shimFor(loginFixes), "shim.js"));
console.log(`legacy: style.css ${styleCss.length} B, ${fixes.gaps.length} gap / ${fixes.ratios.length} aspect-ratio rules; app.js ok`);
