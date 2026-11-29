/**
 * Which browser should Playwright launch?
 *
 * 1. PRERENDER_CHROMIUM_PATH or PW_CHROMIUM, when set.
 * 2. Playwright's own Chromium, when it is installed (Netlify, CI).
 * 3. An installed Google Chrome or Chromium on this machine, so a laptop whose
 *    Playwright browser cache was cleared still builds without any setup
 *    (29 Nov 2026: ~/Library/Caches/ms-playwright had gone).
 *
 * Returns launch options. A full Chrome in new-headless mode has no WebGL
 * unless SwiftShader is allowed, and the home hero needs WebGL.
 */
import fs from 'node:fs';
import { chromium } from 'playwright';

const SYSTEM_BROWSERS = [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome',
  '/usr/bin/google-chrome-stable',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
];

const SWIFTSHADER = ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'];

export function chromeLaunchOptions(extra = {}) {
  const fromEnv = process.env.PRERENDER_CHROMIUM_PATH || process.env.PW_CHROMIUM;
  if (fromEnv) {
    if (!fs.existsSync(fromEnv)) throw new Error(`Browser path ${fromEnv} does not exist`);
    return { headless: true, ...extra, executablePath: fromEnv, args: [...SWIFTSHADER, ...(extra.args || [])] };
  }
  let bundled = '';
  try {
    bundled = chromium.executablePath();
  } catch {
    bundled = '';
  }
  if (bundled && fs.existsSync(bundled)) return { headless: true, ...extra };
  const system = SYSTEM_BROWSERS.find((p) => fs.existsSync(p));
  if (system) return { headless: true, ...extra, executablePath: system, args: [...SWIFTSHADER, ...(extra.args || [])] };
  return { headless: true, ...extra };
}
