// Redraws every logo and app icon PNG from the SVGs in this folder: `node design/brand/render.cjs` from the repo root.
// Change a colour in the SVGs, run this, and the web favicons, phone app icons and brand files all follow.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const brand = __dirname, root = path.join(brand, '..', '..');
const svg = f => fs.readFileSync(path.join(brand, f), 'utf8');

// [source SVG, output, width, height, transparent background]
const targets = [
  ['klyr-mark.svg', 'design/brand/klyr-mark-1024.png', 1024, 1024, true],
  ['klyr-mark.svg', 'design/brand/klyr-mark-512.png', 512, 512, true],
  ['klyr-icon-square.svg', 'design/brand/klyr-app-icon-1024.png', 1024, 1024, false],
  ['klyr-logo.svg', 'design/brand/klyr-logo-2000.png', 2000, 800, true],
  ['klyr-logo-white.svg', 'design/brand/klyr-logo-white-2000.png', 2000, 800, true],
  // Phone apps: the store icon is square (iOS and Android round it), the adaptive foreground is the white mark only.
  ...['mobile', 'agent'].flatMap(app => [
    ['klyr-icon-square.svg', `apps/${app}/assets/icon.png`, 1024, 1024, false],
    ['klyr-foreground.svg', `apps/${app}/assets/adaptive-icon.png`, 1024, 1024, true],
    ['klyr-mark.svg', `apps/${app}/assets/klyr-mark.png`, 112, 112, true],
  ]),
  // Web apps: favicon, home-screen icon and the sidebar mark.
  ...['web', 'pro', 'admin', 'site'].flatMap(app => [
    ['klyr-mark.svg', `apps/${app}/app/icon.png`, 64, 64, true],
    ['klyr-icon-square.svg', `apps/${app}/app/apple-icon.png`, 180, 180, false],
    ['klyr-mark.svg', `apps/${app}/public/klyr-mark.png`, 112, 112, true],
  ]),
];

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  for (const [src, out, w, h, transparent] of targets) {
    const file = path.join(root, out);
    if (!fs.existsSync(path.dirname(file))) continue;
    await p.setViewportSize({ width: w, height: h });
    const body = svg(src).replace(/width="\d+" height="\d+"/, `width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet"`);
    await p.setContent(`<html><body style="margin:0;background:transparent">${body}</body></html>`);
    await p.screenshot({ path: file, omitBackground: transparent });
    console.log('·', out);
  }
  await b.close();
})();
