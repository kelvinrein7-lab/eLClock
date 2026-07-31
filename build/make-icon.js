const fs = require('fs');
const path = require('path');
const PImage = require('pureimage');
const pngToIco = require('png-to-ico');

const ASSETS_DIR = path.join(__dirname, '..', 'assets');
const SIZES = [16, 24, 32, 48, 64, 128, 256];

function drawIcon(size) {
  const img = PImage.make(size, size);
  const ctx = img.getContext('2d');
  const cx = size / 2;
  const cy = size / 2;
  const r = size * 0.46;

  // Background: rounded-square gradient (midnight theme colors)
  const bgGrad = ctx.createLinearGradient(0, 0, size, size);
  bgGrad.addColorStop(0, '#16255c');
  bgGrad.addColorStop(1, '#0a1230');
  ctx.fillStyle = bgGrad;
  roundRect(ctx, 0, 0, size, size, size * 0.22);
  ctx.fill();

  // Outer ring
  ctx.strokeStyle = '#5ec8ff';
  ctx.lineWidth = Math.max(1, size * 0.035);
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();

  // Face
  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  ctx.beginPath();
  ctx.arc(cx, cy, r - size * 0.03, 0, Math.PI * 2);
  ctx.fill();

  // Hour ticks (12, 3, 6, 9)
  ctx.strokeStyle = '#eaf2ff';
  ctx.lineWidth = Math.max(1, size * 0.025);
  for (let i = 0; i < 12; i++) {
    const angle = (i * 30 * Math.PI) / 180;
    const outer = r - size * 0.06;
    const inner = i % 3 === 0 ? r - size * 0.14 : r - size * 0.1;
    ctx.beginPath();
    ctx.moveTo(cx + outer * Math.sin(angle), cy - outer * Math.cos(angle));
    ctx.lineTo(cx + inner * Math.sin(angle), cy - inner * Math.cos(angle));
    ctx.stroke();
  }

  // Hands (10:08-ish, classic clock-icon pose)
  drawHand(ctx, cx, cy, -60, r * 0.5, size * 0.06, '#eaf2ff');
  drawHand(ctx, cx, cy, 125, r * 0.72, size * 0.045, '#5ec8ff');

  // Center dot
  ctx.fillStyle = '#5ec8ff';
  ctx.beginPath();
  ctx.arc(cx, cy, Math.max(1.5, size * 0.035), 0, Math.PI * 2);
  ctx.fill();

  return img;
}

function drawHand(ctx, cx, cy, angleDeg, length, width, color) {
  const angle = (angleDeg * Math.PI) / 180;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + length * Math.sin(angle), cy - length * Math.cos(angle));
  ctx.stroke();
}

function roundRect(ctx, x, y, w, h, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

async function main() {
  fs.mkdirSync(ASSETS_DIR, { recursive: true });

  const pngBuffers = [];
  for (const size of SIZES) {
    const img = drawIcon(size);
    const tmpPath = path.join(ASSETS_DIR, `icon-${size}.png`);
    await PImage.encodePNGToStream(img, fs.createWriteStream(tmpPath));
    pngBuffers.push(fs.readFileSync(tmpPath));
  }

  // Keep the 256px PNG as the app's in-app / tray-fallback image.
  fs.copyFileSync(path.join(ASSETS_DIR, 'icon-256.png'), path.join(ASSETS_DIR, 'icon.png'));

  const icoBuffer = await pngToIco(pngBuffers);
  fs.writeFileSync(path.join(ASSETS_DIR, 'icon.ico'), icoBuffer);

  for (const size of SIZES) {
    fs.unlinkSync(path.join(ASSETS_DIR, `icon-${size}.png`));
  }

  console.log('Icon generated at assets/icon.ico and assets/icon.png');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
