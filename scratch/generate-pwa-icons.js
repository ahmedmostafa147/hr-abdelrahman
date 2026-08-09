const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const svgIcon = `
<svg width="512" height="512" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="512" height="512" rx="100" fill="url(#bg)"/>
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="512" y2="512" gradientUnits="userSpaceOnUse">
      <stop stop-color="#0f172a"/>
      <stop offset="0.5" stop-color="#1e3a8a"/>
      <stop offset="1" stop-color="#2563eb"/>
    </linearGradient>
    <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="#fbbf24"/>
      <stop offset="1" stop-color="#f59e0b"/>
    </linearGradient>
  </defs>
  <!-- Building Icon -->
  <rect x="156" y="160" width="200" height="220" rx="16" fill="white" fill-opacity="0.15" stroke="white" stroke-width="12"/>
  <path d="M196 220 H236 V250 H196 Z M276 220 H316 V250 H276 Z M196 280 H236 V310 H196 Z M276 280 H316 V310 H276 Z" fill="white"/>
  <path d="M226 380 V340 H286 V380" stroke="url(#gold)" stroke-width="14" stroke-linecap="round"/>
  <!-- Crown / Premium Accent -->
  <path d="M206 130 L231 150 L256 120 L281 150 L306 130 L296 160 H216 Z" fill="url(#gold)"/>
  <!-- Text -->
  <text x="256" y="440" text-anchor="middle" fill="white" font-family="sans-serif" font-weight="900" font-size="44" letter-spacing="2">الزعيم ERP</text>
</svg>
`;

const svgSplash = `
<svg width="1080" height="1920" viewBox="0 0 1080 1920" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="1080" height="1920" fill="#0f172a"/>
  <circle cx="540" cy="800" r="400" fill="#2563eb" fill-opacity="0.15"/>
  <circle cx="540" cy="800" r="250" fill="#3b82f6" fill-opacity="0.1"/>
  <g transform="translate(284, 544) scale(1.0)">
    <rect width="512" height="512" rx="100" fill="url(#bg)"/>
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="512" y2="512" gradientUnits="userSpaceOnUse">
        <stop stop-color="#1e3a8a"/>
        <stop offset="1" stop-color="#2563eb"/>
      </linearGradient>
      <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#fbbf24"/>
        <stop offset="1" stop-color="#f59e0b"/>
      </linearGradient>
    </defs>
    <rect x="156" y="160" width="200" height="220" rx="16" fill="white" fill-opacity="0.15" stroke="white" stroke-width="12"/>
    <path d="M196 220 H236 V250 H196 Z M276 220 H316 V250 H276 Z M196 280 H236 V310 H196 Z M276 280 H316 V310 H276 Z" fill="white"/>
    <path d="M226 380 V340 H286 V380" stroke="url(#gold)" stroke-width="14" stroke-linecap="round"/>
    <path d="M206 130 L231 150 L256 120 L281 150 L306 130 L296 160 H216 Z" fill="url(#gold)"/>
  </g>
  <text x="540" y="1180" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-weight="800" font-size="56">نظام الزعيم لإدارة الأعمال</text>
  <text x="540" y="1240" text-anchor="middle" fill="#94a3b8" font-family="sans-serif" font-weight="500" font-size="32">عبدالرحمن الزعيم</text>
</svg>
`;

async function main() {
  const publicDir = path.join(__dirname, '..', 'public');

  const svgBuf = Buffer.from(svgIcon);
  const splashBuf = Buffer.from(svgSplash);

  await sharp(svgBuf).resize(192, 192).png().toFile(path.join(publicDir, 'icon-192.png'));
  await sharp(svgBuf).resize(512, 512).png().toFile(path.join(publicDir, 'icon-512.png'));
  await sharp(svgBuf).resize(180, 180).png().toFile(path.join(publicDir, 'apple-touch-icon.png'));
  await sharp(svgBuf).resize(64, 64).png().toFile(path.join(publicDir, 'favicon.ico'));
  await sharp(splashBuf).resize(1080, 1920).png().toFile(path.join(publicDir, 'splash-screen.png'));

  fs.writeFileSync(path.join(publicDir, 'icon.svg'), svgIcon);

  console.log('PWA icons and splash screen generated successfully!');
}

main().catch(console.error);
