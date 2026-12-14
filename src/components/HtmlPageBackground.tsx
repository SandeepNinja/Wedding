import { useEffect, useRef, useState } from 'react';

export interface FloralBackgroundAssets {
  jaliBorderTile: string;
  lanternMain: string;
  lanternSmall: string;
  roseClusterSharp: string;
  venueMap: string;
}

let cachedAssets: FloralBackgroundAssets | null = null;

function createCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('2D canvas context unavailable');
  }
  return [canvas, ctx];
}

function makeGoldGradient(
  ctx: CanvasRenderingContext2D,
  x0: number,
  y0: number,
  x1: number,
  y1: number
): CanvasGradient {
  const grad = ctx.createLinearGradient(x0, y0, x1, y1);
  grad.addColorStop(0, '#a37b18');
  grad.addColorStop(0.26, '#d4af37');
  grad.addColorStop(0.5, '#f6e3a3');
  grad.addColorStop(0.74, '#c79b24');
  grad.addColorStop(1, '#946e12');
  return grad;
}

function drawBlushRose(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  angle = 0,
  offset = 0
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);

  const shadow = ctx.createRadialGradient(4, 8, radius * 0.2, 4, 8, radius * 1.15);
  shadow.addColorStop(0, 'rgba(110, 31, 47, 0.22)');
  shadow.addColorStop(0.7, 'rgba(110, 31, 47, 0.08)');
  shadow.addColorStop(1, 'rgba(110, 31, 47, 0)');
  ctx.fillStyle = shadow;
  ctx.beginPath();
  ctx.arc(4, 8, radius * 1.15, 0, Math.PI * 2);
  ctx.fill();

  const rings = [
    { count: 7, dist: 0.56, pw: 0.62, ph: 0.52, outer: '#f7dce1', inner: '#e7a9b6', rim: '#fff5f7' },
    { count: 6, dist: 0.41, pw: 0.52, ph: 0.44, outer: '#f5cfd7', inner: '#de95a5', rim: '#fff0f3' },
    { count: 5, dist: 0.27, pw: 0.42, ph: 0.36, outer: '#f0bcc7', inner: '#d47f93', rim: '#fde8ed' },
    { count: 5, dist: 0.16, pw: 0.31, ph: 0.28, outer: '#e7a1b1', inner: '#c46a80', rim: '#fadbe2' },
    { count: 4, dist: 0.08, pw: 0.21, ph: 0.19, outer: '#dd8a9d', inner: '#b0536a', rim: '#f7ced8' },
  ];

  rings.forEach((ring, ringIdx) => {
    for (let i = 0; i < ring.count; i++) {
      const theta = (i / ring.count) * Math.PI * 2 + ringIdx * 0.58 + offset;
      ctx.save();
      ctx.rotate(theta);
      ctx.translate(0, -radius * ring.dist);
      const pw = radius * ring.pw;
      const ph = radius * ring.ph;
      const petalGrad = ctx.createRadialGradient(0, ph * 0.35, pw * 0.08, 0, 0, pw * 1.05);
      petalGrad.addColorStop(0, ring.inner);
      petalGrad.addColorStop(0.62, ring.outer);
      petalGrad.addColorStop(1, ring.rim);
      ctx.fillStyle = petalGrad;
      ctx.beginPath();
      ctx.moveTo(0, ph * 0.65);
      ctx.bezierCurveTo(-pw * 0.92, ph * 0.3, -pw * 0.88, -ph * 0.72, 0, -ph * 0.85);
      ctx.bezierCurveTo(pw * 0.88, -ph * 0.72, pw * 0.92, ph * 0.3, 0, ph * 0.65);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 250, 251, 0.55)';
      ctx.lineWidth = Math.max(1, radius * 0.018);
      ctx.stroke();
      ctx.restore();
    }
  });

  const centerGrad = ctx.createRadialGradient(0, 0, 1, 0, 0, radius * 0.18);
  centerGrad.addColorStop(0, '#9d3f56');
  centerGrad.addColorStop(0.55, '#c96c82');
  centerGrad.addColorStop(1, '#e69ead');
  ctx.fillStyle = centerGrad;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.14, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = 'rgba(255, 238, 242, 0.72)';
  ctx.lineWidth = Math.max(1, radius * 0.02);
  ctx.beginPath();
  for (let a = 0; a < Math.PI * 3.4; a += 0.15) {
    const r = (a / (Math.PI * 3.4)) * radius * 0.16;
    const px = Math.cos(a) * r;
    const py = Math.sin(a) * r;
    if (a === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();
  ctx.restore();
}

function drawSageLeaf(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  length: number,
  width: number,
  angle: number,
  tone: 'sage' | 'olive' = 'sage'
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  const grad = ctx.createLinearGradient(0, 0, length, 0);
  if (tone === 'sage') {
    grad.addColorStop(0, '#7c947d');
    grad.addColorStop(0.55, '#9ab099');
    grad.addColorStop(1, '#bdd0b9');
  } else {
    grad.addColorStop(0, '#6b826d');
    grad.addColorStop(0.55, '#8ca289');
    grad.addColorStop(1, '#b1c4ad');
  }
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(length * 0.32, -width, length * 0.76, -width * 0.65, length, 0);
  ctx.bezierCurveTo(length * 0.76, width * 0.65, length * 0.32, width, 0, 0);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = 'rgba(248, 252, 245, 0.45)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(6, 0);
  ctx.lineTo(length * 0.88, 0);
  ctx.stroke();
  ctx.restore();
}

function drawGoldSprig(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  length: number,
  angle: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.7)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(length * 0.5, -14, length, 4);
  ctx.stroke();

  for (let i = 1; i <= 5; i++) {
    const t = i / 6;
    const lx = length * t;
    const ly = -14 * Math.sin(t * Math.PI) * 0.6;
    ctx.fillStyle = 'rgba(229, 198, 108, 0.72)';
    ctx.beginPath();
    ctx.ellipse(lx, ly - 7, 4, 8, -0.5, 0, Math.PI * 2);
    ctx.ellipse(lx + 3, ly + 8, 4, 8, 0.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function buildRoseClusterDataUrl(): string {
  const [canvas, ctx] = createCanvas(420, 420);
  drawSageLeaf(ctx, 132, 95, 138, 34, 0.14, 'olive');
  drawSageLeaf(ctx, 118, 128, 146, 30, 0.52, 'sage');
  drawSageLeaf(ctx, 88, 148, 132, 32, 1.04, 'olive');
  drawSageLeaf(ctx, 52, 144, 138, 28, 1.44, 'sage');
  drawSageLeaf(ctx, 152, 54, 122, 26, -0.18, 'sage');
  drawSageLeaf(ctx, 185, 88, 92, 20, 0.35, 'olive');

  drawGoldSprig(ctx, 145, 76, 128, 0.04);
  drawGoldSprig(ctx, 78, 158, 118, 1.24);

  drawBlushRose(ctx, 198, 76, 54, 0.4, 0.2);
  drawBlushRose(ctx, 76, 202, 50, -0.5, -0.15);
  drawBlushRose(ctx, 165, 168, 34, 1.1, 0.4);
  drawBlushRose(ctx, 108, 106, 78, 0.12, 0);

  const buds: [number, number, number][] = [
    [258, 98, 11],
    [244, 138, 9],
    [118, 260, 10],
    [152, 226, 8],
  ];
  buds.forEach(([bx, by, br]) => {
    const grad = ctx.createRadialGradient(bx - 2, by - 2, 1, bx, by, br);
    grad.addColorStop(0, '#fff4f6');
    grad.addColorStop(0.55, '#f2bbc7');
    grad.addColorStop(1, '#d9889b');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(bx, by, br, 0, Math.PI * 2);
    ctx.fill();
  });

  return canvas.toDataURL('image/png');
}

function buildJaliBorderTile(): string {
  const [canvas, ctx] = createCanvas(72, 240);
  const gold = makeGoldGradient(ctx, 0, 0, 72, 240);

  const wash = ctx.createLinearGradient(0, 0, 72, 0);
  wash.addColorStop(0, 'rgba(212, 175, 55, 0.12)');
  wash.addColorStop(0.75, 'rgba(212, 175, 55, 0.04)');
  wash.addColorStop(1, 'rgba(212, 175, 55, 0)');
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, 72, 240);

  ctx.strokeStyle = gold;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(8, 0);
  ctx.lineTo(8, 240);
  ctx.moveTo(54, 0);
  ctx.lineTo(54, 240);
  ctx.stroke();

  ctx.lineWidth = 0.85;
  ctx.globalAlpha = 0.72;
  ctx.beginPath();
  ctx.moveTo(13, 0);
  ctx.lineTo(13, 240);
  ctx.moveTo(49, 0);
  ctx.lineTo(49, 240);
  ctx.stroke();
  ctx.globalAlpha = 1;

  const drawMedallion = (cy: number) => {
    ctx.save();
    ctx.strokeStyle = gold;
    ctx.lineWidth = 1.35;
    ctx.beginPath();
    ctx.moveTo(31, cy - 52);
    ctx.bezierCurveTo(49, cy - 30, 50, cy - 14, 46, cy);
    ctx.bezierCurveTo(50, cy + 14, 49, cy + 30, 31, cy + 52);
    ctx.bezierCurveTo(13, cy + 30, 12, cy + 14, 16, cy);
    ctx.bezierCurveTo(12, cy - 14, 13, cy - 30, 31, cy - 52);
    ctx.closePath();
    ctx.stroke();

    ctx.lineWidth = 1.05;
    const starSize = 9.5;
    ctx.strokeRect(31 - starSize * 0.72, cy - starSize * 0.72, starSize * 1.44, starSize * 1.44);
    ctx.save();
    ctx.translate(31, cy);
    ctx.rotate(Math.PI / 4);
    ctx.strokeRect(-6.84, -6.84, starSize * 1.44, starSize * 1.44);
    ctx.restore();

    ctx.fillStyle = gold;
    ctx.beginPath();
    ctx.arc(31, cy, 2.5, 0, Math.PI * 2);
    ctx.fill();

    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(31, cy + dir * 22);
      ctx.quadraticCurveTo(39, cy + dir * 32, 31, cy + dir * 42);
      ctx.quadraticCurveTo(23, cy + dir * 32, 31, cy + dir * 22);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(42, cy + dir * 56, 4.5, 0, Math.PI * 2);
      ctx.arc(20, cy + dir * 56, 4.5, 0, Math.PI * 2);
      ctx.stroke();
    });

    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(54, cy - 60);
    ctx.quadraticCurveTo(65, cy - 45, 57, cy - 30);
    ctx.quadraticCurveTo(67, cy, 57, cy + 30);
    ctx.quadraticCurveTo(65, cy + 45, 54, cy + 60);
    ctx.stroke();
    ctx.restore();
  };

  drawMedallion(60);
  drawMedallion(180);

  return canvas.toDataURL('image/png');
}

function buildLanternDataUrl(isMain: boolean): string {
  const height = isMain ? 290 : 230;
  const [canvas, ctx] = createCanvas(160, height);
  const cx = 80;
  const gold = makeGoldGradient(ctx, 38, 30, 122, height - 20);

  ctx.strokeStyle = gold;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(cx, 0);
  ctx.lineTo(cx, 54);
  ctx.stroke();

  for (let y = 10; y < 52; y += 11) {
    ctx.beginPath();
    ctx.ellipse(cx, y, 3, 4.5, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  const bodyTop = 94;
  const bodyBottom = isMain ? 214 : 172;
  const bodyMid = (bodyTop + bodyBottom) / 2;

  const glow = ctx.createRadialGradient(cx, bodyMid, 4, cx, bodyMid, 62);
  glow.addColorStop(0, 'rgba(255, 241, 184, 0.92)');
  glow.addColorStop(0.38, 'rgba(244, 203, 98, 0.42)');
  glow.addColorStop(0.75, 'rgba(212, 175, 55, 0.12)');
  glow.addColorStop(1, 'rgba(212, 175, 55, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(cx, bodyMid, 62, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = gold;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(cx, 60, 7, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = 'rgba(212, 175, 55, 0.18)';
  ctx.beginPath();
  ctx.moveTo(cx, 66);
  ctx.bezierCurveTo(98, 72, 112, 82, 116, bodyTop);
  ctx.lineTo(44, bodyTop);
  ctx.bezierCurveTo(48, 82, 62, 72, cx, 66);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(cx, 67);
  ctx.quadraticCurveTo(92, 80, 96, bodyTop);
  ctx.moveTo(cx, 67);
  ctx.quadraticCurveTo(68, 80, 64, bodyTop);
  ctx.stroke();

  ctx.fillStyle = gold;
  ctx.beginPath();
  ctx.roundRect(40, 91, 80, 7, 3);
  ctx.fill();

  ctx.fillStyle = 'rgba(255, 248, 224, 0.62)';
  ctx.strokeStyle = gold;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(46, 98);
  ctx.lineTo(114, 98);
  ctx.lineTo(109, bodyBottom);
  ctx.lineTo(51, bodyBottom);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(64, bodyBottom);
  ctx.lineTo(64, 130);
  ctx.quadraticCurveTo(64, 114, cx, 108);
  ctx.quadraticCurveTo(96, 114, 96, 130);
  ctx.lineTo(96, bodyBottom);
  ctx.stroke();

  const flame = ctx.createRadialGradient(cx, bodyMid + 4, 1, cx, bodyMid + 4, 14);
  flame.addColorStop(0, '#ffffff');
  flame.addColorStop(0.4, '#ffe89a');
  flame.addColorStop(1, 'rgba(244, 189, 55, 0)');
  ctx.fillStyle = flame;
  ctx.beginPath();
  ctx.ellipse(cx, bodyMid + 2, 7, 13, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(59, 98);
  ctx.lineTo(61, bodyBottom);
  ctx.moveTo(101, 98);
  ctx.lineTo(99, bodyBottom);
  ctx.stroke();

  ctx.fillStyle = gold;
  ctx.beginPath();
  ctx.roundRect(47, bodyBottom - 2, 66, 6, 3);
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(56, bodyBottom + 4);
  ctx.lineTo(104, bodyBottom + 4);
  ctx.lineTo(cx, bodyBottom + 24);
  ctx.closePath();
  ctx.fillStyle = 'rgba(212, 175, 55, 0.35)';
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(cx, bodyBottom + 24);
  ctx.lineTo(cx, bodyBottom + 42);
  ctx.stroke();
  ctx.fillStyle = gold;
  ctx.beginPath();
  ctx.arc(cx, bodyBottom + 45, 3.5, 0, Math.PI * 2);
  ctx.fill();

  return canvas.toDataURL('image/png');
}

function buildVenueMapDataUrl(): string {
  const [canvas, ctx] = createCanvas(720, 420);
  const bg = ctx.createLinearGradient(0, 0, 720, 420);
  bg.addColorStop(0, '#fdf9f0');
  bg.addColorStop(0.5, '#f9f1e4');
  bg.addColorStop(1, '#f7ebea');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 720, 420);

  ctx.strokeStyle = 'rgba(212, 175, 55, 0.14)';
  ctx.lineWidth = 1;
  for (let x = 36; x < 720; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 420);
    ctx.stroke();
  }
  for (let y = 36; y < 420; y += 48) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(720, y);
    ctx.stroke();
  }

  // SERSA Stadium
  ctx.fillStyle = 'rgba(154, 176, 153, 0.28)';
  ctx.strokeStyle = 'rgba(124, 148, 125, 0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(255, 245, 92, 58, -0.14, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.ellipse(255, 245, 68, 38, -0.14, 0, Math.PI * 2);
  ctx.stroke();

  // Surrounding blocks
  ctx.fillStyle = 'rgba(212, 175, 55, 0.1)';
  ctx.strokeStyle = 'rgba(196, 154, 42, 0.25)';
  ctx.lineWidth = 1;
  const blocks: [number, number, number, number][] = [
    [52, 58, 108, 66],
    [192, 48, 126, 62],
    [354, 52, 118, 72],
    [530, 232, 124, 86],
    [72, 314, 118, 66],
    [350, 310, 134, 68],
  ];
  blocks.forEach(([x, y, w, h]) => {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 8);
    ctx.fill();
    ctx.stroke();
  });

  // Roads
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = 'rgba(182, 145, 62, 0.36)';
  ctx.lineWidth = 24;
  ctx.beginPath();
  ctx.moveTo(0, 212);
  ctx.quadraticCurveTo(220, 152, 430, 176);
  ctx.quadraticCurveTo(560, 192, 720, 132);
  ctx.stroke();
  ctx.lineWidth = 16;
  ctx.beginPath();
  ctx.moveTo(418, 0);
  ctx.quadraticCurveTo(410, 210, 446, 420);
  ctx.stroke();

  ctx.strokeStyle = '#fffdf8';
  ctx.lineWidth = 18;
  ctx.beginPath();
  ctx.moveTo(0, 212);
  ctx.quadraticCurveTo(220, 152, 430, 176);
  ctx.quadraticCurveTo(560, 192, 720, 132);
  ctx.stroke();
  ctx.lineWidth = 11;
  ctx.beginPath();
  ctx.moveTo(418, 0);
  ctx.quadraticCurveTo(410, 210, 446, 420);
  ctx.stroke();

  // Mahatma Gandhi Sabhagar venue footprint
  ctx.fillStyle = 'rgba(110, 31, 47, 0.14)';
  ctx.strokeStyle = '#6e1f2f';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(452, 114, 108, 64, 10);
  ctx.fill();
  ctx.stroke();

  // Compass rose
  const cx = 72;
  const cy = 354;
  ctx.strokeStyle = 'rgba(180, 138, 36, 0.55)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(cx, cy, 22, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = 'rgba(180, 138, 36, 0.55)';
  ctx.beginPath();
  ctx.moveTo(cx, 328);
  ctx.lineTo(77, cy);
  ctx.lineTo(cx, 380);
  ctx.lineTo(67, cy);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#5c725d';
  ctx.font = '600 13px Montserrat, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('SERSA STADIUM', 255, 249);
  ctx.fillStyle = '#7d5b24';
  ctx.font = '500 11px Montserrat, sans-serif';
  ctx.fillText('CHAKRADHARPUR', 142, 140);

  return canvas.toDataURL('image/png');
}

export function getFloralBackgroundAssets(): FloralBackgroundAssets {
  if (!cachedAssets) {
    cachedAssets = {
      jaliBorderTile: buildJaliBorderTile(),
      lanternMain: buildLanternDataUrl(true),
      lanternSmall: buildLanternDataUrl(false),
      roseClusterSharp: buildRoseClusterDataUrl(),
      venueMap: buildVenueMapDataUrl(),
    };
  }
  return cachedAssets;
}

export function useFloralBackgroundAssets(): FloralBackgroundAssets | null {
  const [assets, setAssets] = useState<FloralBackgroundAssets | null>(() => cachedAssets);

  useEffect(() => {
    if (!assets) {
      setAssets(getFloralBackgroundAssets());
    }
  }, [assets]);

  return assets;
}

/**
 * Ambient background layer ported from suraiya-weds-zahid.html:
 * - Repeating gold Islamic jali lattice side borders (left & mirrored right)
 * - Hanging gold Fanoos lanterns with gentle scroll-reactive physics
 * - Blush watercolor rose & sage foliage clusters in viewport corners
 */
export function HtmlPageBackground() {
  const assets = useFloralBackgroundAssets();
  const leftLanternRef = useRef<HTMLImageElement | null>(null);
  const rightLanternRef = useRef<HTMLImageElement | null>(null);
  const topRoseRef = useRef<HTMLImageElement | null>(null);
  const bottomRoseRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (!assets) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    let lastScrollY = window.scrollY;
    let angle = 0;
    let velocity = 0;
    let rafId = 0;
    let ticking = false;

    const animate = () => {
      const currentY = window.scrollY;
      velocity += -angle * 0.045;
      velocity *= 0.91;
      angle += velocity;

      const clamped = Math.max(-9, Math.min(9, angle));
      const parallax = Math.min(34, currentY * 0.024);

      if (leftLanternRef.current) {
        leftLanternRef.current.style.transform = `translate3d(0, 0, 0) rotate(${clamped.toFixed(2)}deg)`;
      }
      if (rightLanternRef.current) {
        rightLanternRef.current.style.transform = `translate3d(0, 0, 0) rotate(${(-clamped * 0.85).toFixed(2)}deg)`;
      }
      if (topRoseRef.current) {
        topRoseRef.current.style.transform = `translate3d(0, ${(-parallax * 0.45).toFixed(1)}px, 0)`;
      }
      if (bottomRoseRef.current) {
        bottomRoseRef.current.style.transform = `translate3d(0, ${(parallax * 0.35).toFixed(1)}px, 0) rotate(180deg)`;
      }

      if (Math.abs(angle) > 0.04 || Math.abs(velocity) > 0.04) {
        rafId = window.requestAnimationFrame(animate);
      } else {
        ticking = false;
      }
    };

    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY;
      lastScrollY = currentY;
      velocity += Math.max(-2.2, Math.min(2.2, delta * 0.032));
      if (!ticking) {
        ticking = true;
        rafId = window.requestAnimationFrame(animate);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.cancelAnimationFrame(rafId);
    };
  }, [assets]);

  if (!assets) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-30 overflow-hidden no-print">
      {/* Repeating gold Islamic jali lattice borders along left & right edges */}
      <div
        className="fixed inset-y-0 left-0 w-7 sm:w-12 md:w-16 opacity-80"
        style={{
          backgroundImage: `url(${assets.jaliBorderTile})`,
          backgroundRepeat: 'repeat-y',
          backgroundSize: '100% auto',
        }}
      />
      <div
        className="fixed inset-y-0 right-0 w-7 sm:w-12 md:w-16 opacity-80"
        style={{
          backgroundImage: `url(${assets.jaliBorderTile})`,
          backgroundRepeat: 'repeat-y',
          backgroundSize: '100% auto',
          transform: 'scaleX(-1)',
        }}
      />

      {/* Hanging gold Fanoos lanterns tucked neatly below the top navigation bar */}
      <div className="fixed top-14 left-3 sm:left-8 md:left-14 flex items-start gap-1">
        <div className="anim-sway origin-top">
          <img
            ref={leftLanternRef}
            src={assets.lanternMain}
            alt=""
            className="w-10 sm:w-14 md:w-16 origin-top select-none will-change-transform drop-shadow-[0_6px_12px_rgba(212,175,55,0.22)]"
          />
        </div>
        <div className="hidden lg:block anim-sway origin-top" style={{ animationDelay: '-2.1s' }}>
          <img
            src={assets.lanternSmall}
            alt=""
            className="w-9 md:w-11 origin-top select-none opacity-85"
          />
        </div>
      </div>

      <div className="fixed top-14 right-3 sm:right-8 md:right-14 flex items-start gap-1">
        <div className="hidden lg:block anim-sway origin-top" style={{ animationDelay: '-1.3s' }}>
          <img
            src={assets.lanternSmall}
            alt=""
            className="w-9 md:w-11 origin-top select-none opacity-85"
          />
        </div>
        <div className="anim-sway origin-top" style={{ animationDelay: '-3.1s' }}>
          <img
            ref={rightLanternRef}
            src={assets.lanternMain}
            alt=""
            className="w-10 sm:w-14 md:w-16 origin-top select-none will-change-transform drop-shadow-[0_6px_12px_rgba(212,175,55,0.22)]"
          />
        </div>
      </div>

      {/* Watercolor blush-rose & sage foliage clusters in viewport corners */}
      <div className="fixed top-10 -left-8 sm:-left-6 anim-rose-breathe">
        <img
          ref={topRoseRef}
          src={assets.roseClusterSharp}
          alt=""
          className="w-24 sm:w-36 md:w-44 select-none opacity-85 will-change-transform"
        />
      </div>

      <div
        className="fixed -bottom-8 -right-8 sm:-bottom-7 sm:-right-7 anim-rose-breathe"
        style={{ animationDelay: '-3.4s' }}
      >
        <img
          ref={bottomRoseRef}
          src={assets.roseClusterSharp}
          alt=""
          className="w-28 sm:w-40 md:w-48 rotate-180 select-none opacity-85 will-change-transform"
        />
      </div>
    </div>
  );
}
