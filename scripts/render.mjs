import puppeteer from "puppeteer-core";
import { resolve, dirname, basename, extname, join } from "path";
import { existsSync, mkdirSync } from "fs";

// --- Auto-detect browser ---
const CANDIDATES = [
  // macOS
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  // Linux
  "/usr/bin/google-chrome",
  "/usr/bin/chromium-browser",
  "/usr/bin/microsoft-edge",
  "/usr/bin/chromium",
];

function findBrowser() {
  for (const p of CANDIDATES) {
    if (existsSync(p)) return p;
  }
  console.error(
    "No browser found. Please install Chrome, Edge, or Chromium."
  );
  process.exit(1);
}

// --- Resolve args ---
const args = process.argv.slice(2);
const htmlPath = resolve(args[0]);
let outPath = resolve(args[1]);
const selector = args[2] || "body";
const scale = parseFloat(args[3]) || 2;
const vpWidth = parseInt(args[4]) || 1280;
const vpHeight = parseInt(args[5]) || 800;
const browserPath = args[6] || findBrowser();

// --- Ensure output dir exists ---
mkdirSync(dirname(outPath), { recursive: true });

// --- Auto-increment filename to avoid overwrite ---
if (existsSync(outPath)) {
  const dir = dirname(outPath);
  const ext = extname(outPath);
  const base = basename(outPath, ext);
  let n = 2;
  while (existsSync(join(dir, `${base}-${n}${ext}`))) n++;
  outPath = join(dir, `${base}-${n}${ext}`);
}

// --- Render ---
const browser = await puppeteer.launch({
  executablePath: browserPath,
  headless: "new",
});

try {
  const page = await browser.newPage();
  await page.setViewport({
    width: vpWidth,
    height: vpHeight,
    deviceScaleFactor: scale,
  });
  await page.goto(`file://${htmlPath}`, {
    waitUntil: "networkidle0",
    timeout: 30000,
  });

  if (selector && selector !== "body") {
    const el = await page.$(selector);
    if (el) {
      await el.screenshot({ path: outPath, type: "png" });
    } else {
      console.error(
        `Selector "${selector}" not found, falling back to full page`
      );
      await page.screenshot({ path: outPath, type: "png", fullPage: true });
    }
  } else {
    await page.screenshot({ path: outPath, type: "png", fullPage: true });
  }

  console.log(outPath);
} catch (err) {
  console.error(`Render failed: ${err.message}`);
  process.exitCode = 1;
} finally {
  await browser.close();
}
