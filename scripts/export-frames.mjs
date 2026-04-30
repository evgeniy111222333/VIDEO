import fs from 'node:fs/promises';
import path from 'node:path';
import { spawn } from 'node:child_process';
import puppeteer from 'puppeteer';

const exportUrl = process.env.KIDAL_EXPORT_URL ?? 'http://127.0.0.1:5173';
const width = Number(process.env.KIDAL_EXPORT_WIDTH ?? 3840);
const height = Number(process.env.KIDAL_EXPORT_HEIGHT ?? 2160);
const fps = Number(process.env.KIDAL_EXPORT_FPS ?? 60);
const startSeconds = Number(process.env.KIDAL_EXPORT_START ?? 0);
const secondsLimit = process.env.KIDAL_EXPORT_SECONDS ? Number(process.env.KIDAL_EXPORT_SECONDS) : undefined;
const outputDir = path.resolve(process.env.KIDAL_EXPORT_FRAMES_DIR ?? 'renders/frames');

let devServer;

async function main() {
  await fs.mkdir(outputDir, { recursive: true });
  const serverAlreadyRunning = await isReachable(exportUrl);

  if (!serverAlreadyRunning) {
    devServer = startDevServer();
    await waitForUrl(exportUrl, 30_000);
  }

  const browser = await puppeteer.launch({
    headless: true,
    defaultViewport: { width, height, deviceScaleFactor: 1 },
    args: ['--disable-dev-shm-usage', '--hide-scrollbars', '--no-sandbox']
  });

  try {
    const page = await browser.newPage();
    await page.goto(exportUrl, { waitUntil: 'networkidle0' });
    await page.evaluate(() => window.kidalRenderApi?.ready);

    const duration = await page.evaluate(() => window.kidalRenderApi?.getDuration() ?? 0);
    const renderSeconds = secondsLimit ?? Math.max(0, duration - startSeconds);
    const frameCount = Math.ceil(renderSeconds * fps);

    console.log(`Rendering ${frameCount} frames at ${width}x${height}, ${fps}fps`);
    for (let frame = 0; frame < frameCount; frame += 1) {
      const seconds = startSeconds + frame / fps;
      await page.evaluate((time) => window.kidalRenderApi?.seek(time), seconds);
      await page.screenshot({
        path: path.join(outputDir, `frame_${String(frame).padStart(5, '0')}.png`),
        type: 'png'
      });

      if (frame % fps === 0) {
        console.log(`Rendered ${frame}/${frameCount} frames (${seconds.toFixed(2)}s)`);
      }
    }
  } finally {
    await browser.close();
    if (devServer) {
      devServer.kill();
    }
  }
}

function startDevServer() {
  const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
  const child = spawn(npm, ['run', 'dev', '--', '--host', '127.0.0.1', '--port', '5173'], {
    stdio: 'inherit',
    shell: false
  });
  child.on('exit', (code) => {
    if (code !== null && code !== 0) {
      console.error(`Vite dev server exited with code ${code}`);
    }
  });
  return child;
}

async function isReachable(url) {
  try {
    const response = await fetch(url);
    return response.ok;
  } catch {
    return false;
  }
}

async function waitForUrl(url, timeoutMs) {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    if (await isReachable(url)) {
      return;
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  throw new Error(`Timed out waiting for ${url}`);
}

main().catch((error) => {
  if (devServer) {
    devServer.kill();
  }
  console.error(error);
  process.exitCode = 1;
});
