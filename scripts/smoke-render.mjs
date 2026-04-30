import fs from 'node:fs/promises';
import path from 'node:path';
import puppeteer from 'puppeteer';

const url = process.env.KIDAL_EXPORT_URL ?? 'http://127.0.0.1:5173';
const screenshotDir = path.resolve('renders/smoke');

const viewports = [
  { name: 'desktop-intro', width: 1440, height: 810, seek: 49, requireThree: false },
  { name: 'desktop-convoy', width: 1440, height: 810, preset: 'convoy', requireThree: true, requireFactions: true },
  { name: 'desktop-schoolStrike', width: 1440, height: 810, preset: 'schoolStrike', requireThree: true, requireFactions: true },
  { name: 'desktop-alkitContact', width: 1440, height: 810, preset: 'alkitContact', requireThree: true, requireFactions: true },
  { name: 'desktop-nightCapture', width: 1440, height: 810, preset: 'nightCapture', requireThree: true, requireFactions: true },
  { name: 'mobile-nightCapture', width: 390, height: 844, preset: 'nightCapture', requireThree: true, requireFactions: false }
];

async function main() {
  await fs.mkdir(screenshotDir, { recursive: true });
  const browser = await puppeteer.launch({
    headless: true,
    defaultViewport: null,
    args: ['--disable-dev-shm-usage', '--hide-scrollbars', '--no-sandbox']
  });

  try {
    const page = await browser.newPage();
    for (const viewport of viewports) {
      await page.setViewport({ width: viewport.width, height: viewport.height, deviceScaleFactor: 1 });
      await page.goto(url, { waitUntil: 'networkidle0' });
      await page.evaluate(() => window.kidalRenderApi?.ready);
      if (viewport.preset) {
        await page.evaluate((preset) => window.kidalRenderApi?.seekPreset(preset), viewport.preset);
      } else {
        await page.evaluate((seconds) => window.kidalRenderApi?.seek(seconds), viewport.seek);
      }
      await page.screenshot({ path: path.join(screenshotDir, `${viewport.name}.png`), fullPage: false });

      const result = await page.evaluate(() => {
        function sampleCanvas(selector) {
          const source = document.querySelector(selector);
          if (!(source instanceof HTMLCanvasElement)) {
            return { selector, exists: false, nonBlankRatio: 0 };
          }

          const probe = document.createElement('canvas');
          probe.width = 96;
          probe.height = 54;
          const ctx = probe.getContext('2d', { willReadFrequently: true });
          if (!ctx) {
            return { selector, exists: true, nonBlankRatio: 0 };
          }

          ctx.drawImage(source, 0, 0, probe.width, probe.height);
          const data = ctx.getImageData(0, 0, probe.width, probe.height).data;
          let nonBlank = 0;
          let luminanceSum = 0;
          let luminanceSqSum = 0;
          for (let i = 0; i < data.length; i += 4) {
            const luminance = (data[i] + data[i + 1] + data[i + 2]) / (255 * 3);
            luminanceSum += luminance;
            luminanceSqSum += luminance * luminance;
            if (data[i] > 4 || data[i + 1] > 4 || data[i + 2] > 4 || data[i + 3] > 4) {
              nonBlank += 1;
            }
          }
          const pixels = probe.width * probe.height;
          const mean = luminanceSum / pixels;
          return {
            selector,
            exists: true,
            nonBlankRatio: nonBlank / pixels,
            luminanceMean: mean,
            luminanceVariance: luminanceSqSum / pixels - mean * mean
          };
        }

        const cards = [...document.querySelectorAll('.hud-card')].map((card) => {
          const rect = card.getBoundingClientRect();
          return {
            width: rect.width,
            height: rect.height,
            visible: rect.width > 0 && rect.height > 0,
            fitsViewport: rect.left >= 0 && rect.right <= window.innerWidth && rect.top >= 0 && rect.bottom <= window.innerHeight
          };
        });
        const hud = document.querySelector('.hud');
        const hudBrand = document.querySelector('.hud-brand');
        const hudRect = hudBrand?.getBoundingClientRect();
        const originalPointerEvents = hud instanceof HTMLElement ? hud.style.pointerEvents : '';
        if (hud instanceof HTMLElement) {
          hud.style.pointerEvents = 'auto';
        }
        const topElement = hudRect
          ? document.elementFromPoint(hudRect.left + Math.min(40, hudRect.width / 2), hudRect.top + Math.min(14, hudRect.height / 2))
          : undefined;
        if (hud instanceof HTMLElement) {
          hud.style.pointerEvents = originalPointerEvents;
        }
        const hudVisible = Boolean(hudBrand && hudRect && hudRect.width > 0 && hudRect.height > 0 && topElement?.closest('.hud'));
        const documentaryLower = document.querySelector('.documentary-lower');
        const documentaryRect = documentaryLower?.getBoundingClientRect();
        const factions = [...document.querySelectorAll('.faction-card')].map((card) => {
          const rect = card.getBoundingClientRect();
          return {
            width: rect.width,
            height: rect.height,
            visible: rect.width > 0 && rect.height > 0
          };
        });
        const legacyUiMissing = !document.querySelector('.scene-rail') && !document.querySelector('.hud-legend') && !document.querySelector('.hud-controls');

        return {
          map: sampleCanvas('.maplibregl-canvas'),
          three: sampleCanvas('.three-overlay'),
          cards,
          hudVisible,
          documentaryLower: {
            visible: Boolean(documentaryRect && documentaryRect.width > 0 && documentaryRect.height > 0),
            fitsViewport: Boolean(
              documentaryRect &&
              documentaryRect.left >= 0 &&
              documentaryRect.right <= window.innerWidth &&
              documentaryRect.top >= 0 &&
              documentaryRect.bottom <= window.innerHeight
            )
          },
          factions,
          legacyUiMissing,
          sceneTitle: document.querySelector('[data-role="scene-title"]')?.textContent ?? ''
        };
      });

      console.log(`${viewport.name}: ${JSON.stringify(result)}`);
      if (!result.map.exists || result.map.nonBlankRatio < 0.8 || result.map.luminanceVariance < 0.00003) {
        throw new Error(`${viewport.name} MapLibre canvas is blank, flat, or missing.`);
      }
      if (viewport.requireThree && (!result.three.exists || result.three.nonBlankRatio < 0.00005)) {
        throw new Error(`${viewport.name} Three overlay canvas is blank or missing.`);
      }
      if (!result.hudVisible || result.cards.length === 0) {
        throw new Error(`${viewport.name} HUD is not visually on top or has no active card.`);
      }
      if (!result.documentaryLower.visible || !result.documentaryLower.fitsViewport || !result.legacyUiMissing) {
        throw new Error(`${viewport.name} documentary lower HUD is missing, clipped, or legacy game UI is still present.`);
      }
      if (viewport.requireFactions && result.factions.length < 2) {
        throw new Error(`${viewport.name} faction dossier cards are missing.`);
      }
      if (viewport.requireFactions && result.factions.some((card) => !card.visible)) {
        throw new Error(`${viewport.name} faction dossier card is invisible.`);
      }
      if (result.cards.some((card) => !card.visible || !card.fitsViewport)) {
        throw new Error(`${viewport.name} HUD card is clipped or invisible.`);
      }
    }
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
