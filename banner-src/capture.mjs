import puppeteer from "puppeteer-core";
import { pathToFileURL } from "node:url";
import { mkdirSync } from "node:fs";
const [, , html, outDir, nStr, only] = process.argv;
const N = Number(nStr);
mkdirSync(outDir, { recursive: true });
const browser = await puppeteer.launch({ executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe", headless: true, args: ["--force-color-profile=srgb"] });
const page = await browser.newPage();
await page.setViewport({ width: 1280, height: 400, deviceScaleFactor: 2 });
await page.goto(pathToFileURL(html).href, { waitUntil: "load" });
await page.waitForSelector("body[data-ready]");
const frames = only !== undefined ? only.split(",").map(Number) : [...Array(N).keys()];
for (const i of frames) {
  await page.evaluate((t) => window.draw(t), i / N);
  await page.screenshot({ path: `${outDir}/f${String(i).padStart(3, "0")}.png` });
}
await browser.close();
console.log("captured", frames.length);
