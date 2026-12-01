import { spawn } from "node:child_process";
import { once } from "node:events";
import { mkdir, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import assert from "node:assert/strict";

const preview = process.argv.includes("--preview");
const outputDir = resolve(process.env.WATER_DANCE_OUTPUT_DIR ?? "renders");
await mkdir(outputDir, { recursive: true });
const source = fileURLToPath(new URL("./water-dance-final-film.html", import.meta.url));
const browser = spawn(process.env.CHROME_BIN ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", [
  "--headless", "--enable-unsafe-swiftshader", "--use-angle=swiftshader",
  "--disable-background-networking", "--remote-debugging-pipe",
  "--user-data-dir=" + join(outputDir, "chrome-profile"), "about:blank",
], { stdio: ["ignore", "ignore", "ignore", "pipe", "pipe"] });

const requests = new Map();
let id = 0;
let buffer = "";
browser.stdio[4].setEncoding("utf8");
browser.stdio[4].on("data", chunk => {
  buffer += chunk;
  const parts = buffer.split("\0");
  buffer = parts.pop();
  for (const part of parts) {
    const message = JSON.parse(part);
    if (!message.id) continue;
    const request = requests.get(message.id);
    requests.delete(message.id);
    if (message.error) request.reject(new Error(JSON.stringify(message.error)));
    else request.resolve(message.result);
  }
});
browser.on("exit", code => {
  for (const request of requests.values()) request.reject(new Error("Chrome exited " + code));
});

function command(method, params = {}, sessionId) {
  return new Promise((resolve, reject) => {
    const requestId = ++id;
    requests.set(requestId, { resolve, reject });
    browser.stdio[3].write(JSON.stringify({ id: requestId, method, params, sessionId }) + "\0");
  });
}
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
let encoder;

try {
  const { targetId } = await command("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await command("Target.attachToTarget", { targetId, flatten: true });
  const page = (method, params) => command(method, params, sessionId);
  await page("Page.enable");
  await page("Runtime.enable");
  await page("Emulation.setDeviceMetricsOverride", { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
  await page("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: "light" }] });
  await page("Page.navigate", { url: pathToFileURL(source).href });

  async function evaluate(expression) {
    const response = await page("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
    if (response.exceptionDetails) throw new Error(JSON.stringify(response.exceptionDetails));
    return response.result.value;
  }

  let ready = false;
  for (let i = 0; i < 70 && !ready; i++) {
    await sleep(100);
    ready = await evaluate("window.waterDanceReady?.() === true");
  }
  assert.ok(ready, "Map geometry and projected terrain ready");
  assert.equal(await evaluate('document.querySelector(".water-dance-map").dataset.renderer'), "webgl");
  assert.equal(await evaluate("document.documentElement.scrollHeight"), 1080);
  await evaluate("document.fonts.ready.then(() => true)");
  const layout = await evaluate(`(() => {
    const map = document.querySelector(".water-dance-map");
    const bounds = map.getBoundingClientRect();
    const css = getComputedStyle(map);
    const title = getComputedStyle(document.querySelector(".water-dance-heading > p"));
    const subtitle = document.querySelector(".water-dance-subtitle");
    const timer = document.querySelector(".water-dance-transport").getBoundingClientRect();
    const footnotes = Array.from(document.querySelector(".water-dance-footer").children, element =>
      element.getBoundingClientRect().toJSON());
    return {
      map: bounds.toJSON(), outline: css.outlineWidth, offset: css.outlineOffset,
      titleSize: title.fontSize, titleWeight: title.fontWeight,
      italic: getComputedStyle(subtitle).fontStyle,
      subtitleBottom: subtitle.getBoundingClientRect().bottom,
      timerBottom: timer.bottom, timerRight: timer.right,
      legendGap: footnotes[2].left - footnotes[1].right,
      footerCentres: footnotes.map(part => (part.top + part.bottom) / 2),
    };
  })()`);
  assert.equal(layout.map.width, 1816);
  assert.equal(layout.map.height, 828);
  assert.equal(layout.map.left, 52);
  assert.equal(1920 - layout.map.right - 4, 48);
  assert.equal(layout.map.top, 165);
  assert.equal(layout.outline, "1px");
  assert.equal(layout.offset, "3px");
  assert.equal(layout.titleSize, "21px");
  assert.equal(layout.titleWeight, "650");
  assert.equal(layout.italic, "normal");
  assert.ok(Math.abs(layout.timerBottom - layout.subtitleBottom) < 3, JSON.stringify(layout));
  assert.equal(layout.timerRight, 1872);
  assert.ok(layout.legendGap >= 32, JSON.stringify(layout));
  assert.ok(layout.footerCentres.every(y => Math.abs(y - layout.footerCentres[0]) < 1));
  console.log("Verified 1 px outline, 3 px inset gap, subtitle and timer alignment, and footer legend gap of " + layout.legendGap.toFixed(0) + " px.");


  async function capture(fraction, format) {
    await evaluate("window.renderTideFrame(" + fraction + ")");
    const options = format === "jpeg" ? { format, quality: 98 } : { format };
    const { data } = await page("Page.captureScreenshot", options);
    return Buffer.from(data, "base64");
  }

  const first = await capture(0, "png");
  const wrap = await capture(1, "png");
  const middle = await capture(.5, "png");
  assert.ok(first.equals(wrap), "Rendered cycle at t=0 matches t=20s exactly");
  assert.ok(!first.equals(middle), "Tidal surface changes during the cycle");

  if (preview) {
    await writeFile(join(outputDir, "water-dance-final-first.png"), first);
    await writeFile(join(outputDir, "water-dance-final-middle.png"), middle);
    console.log("1080p preview ready. First frame and cycle endpoint match.");
  } else {
    const totalFrames = 600;
    encoder = spawn(process.env.FFMPEG_BIN ?? "ffmpeg", [
      "-hide_banner", "-loglevel", "error", "-nostdin", "-y",
      "-f", "image2pipe", "-framerate", "30", "-c:v", "mjpeg", "-i", "pipe:0",
      "-an", "-c:v", "libx264", "-preset", "medium", "-crf", "17", "-pix_fmt", "yuv420p",
      "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709",
      "-movflags", "+faststart", "-metadata", "title=Water Dance: The Invisible Rhythm",
      "-metadata", "comment=One modelled M2 tidal cycle in 20 seconds. Tide: NOC and Met Office. Terrain: Natural Earth.",
      join(outputDir, "water-dance.mp4"),
    ], { stdio: ["pipe", "ignore", "inherit"] });
    const encoderDone = once(encoder, "close");
    encoder.stdin.on("error", error => console.error(error.message));
    for (let frame = 0; frame < totalFrames; frame++) {
      const image = await capture(frame / totalFrames, "jpeg");
      assert.ok(!encoder.stdin.destroyed, "Video encoder accepts frames");
      if (!encoder.stdin.write(image)) await once(encoder.stdin, "drain");
      if ((frame + 1) % 100 === 0) console.log("Rendered " + (frame + 1) + " / " + totalFrames + " frames");
    }
    encoder.stdin.end();
    const [status] = await encoderDone;
    assert.equal(status, 0, "FFmpeg video encoding completed");
  }
} finally {
  if (encoder && encoder.exitCode === null) encoder.kill();
  browser.kill();
}
