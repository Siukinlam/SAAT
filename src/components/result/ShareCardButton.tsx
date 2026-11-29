'use client';

import { useState } from 'react';
import { Check, ImageDown } from 'lucide-react';
import { useLocale } from '@/lib/i18n/LocaleContext';
import { UI_COPY } from '@/lib/i18n/dictionary';
import {
  DIMENSIONS,
  FAMILIES,
  getFamilyFromCode,
  type DimensionScores,
  type SAATType,
} from '@/lib/types';
import { getArchetypeImagePath } from '@/components/brand/ArchetypePortrait';
import { Button } from '@/components/ui/Button';

interface ShareCardButtonProps {
  type: SAATType;
  scores: DimensionScores;
  isPersonalResult: boolean;
}

const SERIF_FONT = 'Georgia, "Noto Serif SC", "Songti SC", serif';
const SANS_FONT = '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif';
const MONO_FONT = '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace';

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function drawRoundedBox(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  fill?: string,
  stroke?: string,
  lineWidth = 1
) {
  roundRectPath(ctx, x, y, w, h, r);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.lineWidth = lineWidth;
    ctx.strokeStyle = stroke;
    ctx.stroke();
  }
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const lines: string[] = [];
  const hasSpaces = text.includes(' ');
  const tokens = hasSpaces ? text.split(/(\s+)/) : Array.from(text);

  let current = '';
  for (const token of tokens) {
    const candidate = current + token;
    if (ctx.measureText(candidate.trimEnd()).width <= maxWidth) {
      current = candidate;
    } else {
      if (current.trim().length > 0) {
        lines.push(current.trim());
        current = token.trimStart();
      } else {
        // Long single token fallback
        let chunk = '';
        for (const ch of Array.from(token)) {
          if (ctx.measureText(chunk + ch).width <= maxWidth) {
            chunk += ch;
          } else {
            if (chunk) lines.push(chunk);
            chunk = ch;
          }
        }
        current = chunk;
      }
      if (lines.length >= maxLines) break;
    }
  }
  if (lines.length < maxLines && current.trim().length > 0) {
    lines.push(current.trim());
  }

  // Add ellipsis if truncated
  if (lines.length === maxLines) {
    const joined = lines.join('');
    if (joined.length < text.replace(/\s+/g, '').length && lines[maxLines - 1].length > 2) {
      let last = lines[maxLines - 1];
      while (last.length > 1 && ctx.measureText(`${last}…`).width > maxWidth) {
        last = last.slice(0, -1);
      }
      lines[maxLines - 1] = `${last.trimEnd()}…`;
    }
  }
  return lines;
}

function loadCardPortrait(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export function ShareCardButton({
  type,
  scores,
  isPersonalResult,
}: ShareCardButtonProps) {
  const { locale, tr } = useLocale();
  const [saved, setSaved] = useState(false);

  const handleDownloadCard = async () => {
    const [portraitImg] = await Promise.all([
      loadCardPortrait(getArchetypeImagePath(type.code)),
      (async () => {
        try {
          if (typeof document !== 'undefined' && 'fonts' in document) {
            await document.fonts.ready;
          }
        } catch {
          // Proceed with fallback fonts if font readiness check throws
        }
      })(),
    ]);

    const W = 1200;
    const H = 675;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const family = FAMILIES[getFamilyFromCode(type.code)];
    const letters = type.code.split('-');
    const scoreVals = [scores.d1, scores.d2, scores.d3, scores.d4];

    // 1. Warm ivory background + soft radial washes
    ctx.fillStyle = '#FAF8F4';
    ctx.fillRect(0, 0, W, H);

    const g1 = ctx.createRadialGradient(180, 40, 20, 180, 40, 480);
    g1.addColorStop(0, 'rgba(38, 84, 124, 0.06)');
    g1.addColorStop(1, 'rgba(38, 84, 124, 0)');
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, W, H);

    const g2 = ctx.createRadialGradient(1040, 110, 20, 1040, 110, 460);
    g2.addColorStop(0, `${family.accentHex}14`);
    g2.addColorStop(1, `${family.accentHex}00`);
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, W, H);

    // 2. Main editorial card container
    const cardX = 28;
    const cardY = 28;
    const cardW = W - 56;
    const cardH = H - 56;
    drawRoundedBox(ctx, cardX, cardY, cardW, cardH, 24, '#FFFFFF', '#E6E0D4', 1.5);

    // Top linen header band (clipped inside rounded top corners)
    ctx.save();
    roundRectPath(ctx, cardX, cardY, cardW, cardH, 24);
    ctx.clip();
    ctx.fillStyle = '#F3EFE7';
    ctx.fillRect(cardX, cardY, cardW, 64);
    ctx.fillStyle = family.accentHex;
    ctx.fillRect(cardX, cardY, cardW, 4);
    ctx.strokeStyle = '#E6E0D4';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cardX, cardY + 64);
    ctx.lineTo(cardX + cardW, cardY + 64);
    ctx.stroke();
    ctx.restore();

    // Header brand mark + label
    drawRoundedBox(ctx, 62, 46, 30, 30, 7, '#1E2D4A');
    ctx.strokeStyle = '#FAF8F4';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(77, 52);
    ctx.lineTo(86, 61);
    ctx.lineTo(77, 70);
    ctx.lineTo(68, 61);
    ctx.closePath();
    ctx.stroke();
    ctx.fillStyle = '#FAF8F4';
    ctx.beginPath();
    ctx.arc(77, 61, 2.1, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#56514A';
    ctx.font = `600 13px ${MONO_FONT}`;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    const headerTitle =
      locale === 'zh'
        ? 'SAAT · 学生学业倾向类型系统'
        : 'SAAT · STUDENT ACADEMIC APTITUDE TYPE';
    ctx.fillText(headerTitle, 104, 62);

    // Header right status pill
    const badgeLabel = isPersonalResult
      ? locale === 'zh'
        ? '60 题个人专属档案'
        : 'PERSONALIZED · 60 ITEMS'
      : locale === 'zh'
        ? '标准学格档案'
        : 'ARCHETYPE PROFILE';
    ctx.font = `600 12px ${MONO_FONT}`;
    const badgeW = ctx.measureText(badgeLabel).width + 26;
    drawRoundedBox(
      ctx,
      cardX + cardW - badgeW - 34,
      47,
      badgeW,
      28,
      14,
      '#FFFFFF',
      '#D5CCB9',
      1
    );
    ctx.fillStyle = '#1E2D4A';
    ctx.textAlign = 'center';
    ctx.fillText(badgeLabel, cardX + cardW - badgeW / 2 - 34, 62);

    // 3. Left column: Optional Portrait Plate + Family badge + 4-letter code tiles + Archetype Name + Tagline
    const leftX = 64;
    const hasPortrait = portraitImg !== null;

    if (portraitImg) {
      const plateX = leftX;
      const plateY = 114;
      const plateS = 140;
      drawRoundedBox(
        ctx,
        plateX,
        plateY,
        plateS,
        plateS,
        18,
        '#FAF8F4',
        family.borderHex,
        1.4
      );
      ctx.save();
      roundRectPath(ctx, plateX + 2, plateY + 2, plateS - 4, plateS - 4, 16);
      ctx.clip();
      const pad = 6;
      const box = plateS - pad * 2;
      const scale = Math.min(box / portraitImg.width, box / portraitImg.height);
      const dw = portraitImg.width * scale;
      const dh = portraitImg.height * scale;
      ctx.drawImage(
        portraitImg,
        plateX + pad + (box - dw) / 2,
        plateY + pad + (box - dh) / 2,
        dw,
        dh
      );
      ctx.restore();
    }

    const textX = hasPortrait ? 224 : leftX;
    const maxTextW = hasPortrait ? 464 : 620;

    const famText = `${tr(family.name)} · ${family.codePair}`;
    ctx.font = `600 14px ${SANS_FONT}`;
    const famW = ctx.measureText(famText).width + 28;
    drawRoundedBox(ctx, textX, 118, famW, 30, 15, family.softBgHex, family.borderHex, 1.2);
    ctx.fillStyle = family.textHex;
    ctx.textAlign = 'left';
    ctx.fillText(famText, textX + 14, 134);

    // 4-letter code tiles
    const tileStartX = textX + famW + 14;
    const tileW = 36;
    const tileH = 34;
    letters.forEach((letter, idx) => {
      const dim = DIMENSIONS[idx];
      const tx = tileStartX + idx * (tileW + 8);
      drawRoundedBox(ctx, tx, 116, tileW, tileH, 8, dim.softBgHex, dim.borderHex, 1.2);
      ctx.fillStyle = dim.colorHex;
      ctx.font = `700 18px ${MONO_FONT}`;
      ctx.textAlign = 'center';
      ctx.fillText(letter, tx + tileW / 2, 134);
    });

    // Archetype Name
    const nameText = tr(type.name);
    ctx.fillStyle = '#181614';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    let titleSize = hasPortrait ? 42 : 48;
    ctx.font = `700 ${titleSize}px ${SERIF_FONT}`;
    while (titleSize > 28 && ctx.measureText(nameText).width > maxTextW) {
      titleSize -= 2;
      ctx.font = `700 ${titleSize}px ${SERIF_FONT}`;
    }
    ctx.fillText(nameText, textX, hasPortrait ? 202 : 214);

    // Tagline (max 2 lines)
    const taglineText = tr(type.tagline);
    ctx.fillStyle = '#56514A';
    ctx.font = `400 ${hasPortrait ? 17 : 18}px ${SANS_FONT}`;
    const taglineLines = wrapLines(ctx, taglineText, maxTextW, 2);
    taglineLines.forEach((line, idx) => {
      ctx.fillText(line, textX, (hasPortrait ? 236 : 250) + idx * 25);
    });

    // Divider above Dimension Bars
    ctx.strokeStyle = '#F0ECE3';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(leftX, 306);
    ctx.lineTo(686, 306);
    ctx.stroke();

    // 4. Dimension Bars (4 rows)
    const barTrackW = 430;
    const barStartX = leftX + 188;
    DIMENSIONS.forEach((dim, i) => {
      const rowY = 340 + i * 56;
      const val = Math.max(0, Math.min(1, scoreVals[i]));
      const isRight = val > 0.5;
      const leftPct = Math.round((1 - val) * 100);
      const rightPct = Math.round(val * 100);
      const dominantPct = isRight ? rightPct : leftPct;
      const dominantPole = isRight ? dim.right : dim.left;

      // Dimension title
      ctx.fillStyle = dim.colorHex;
      ctx.beginPath();
      ctx.arc(leftX + 5, rowY - 4, 4.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#181614';
      ctx.font = `600 15px ${SANS_FONT}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(tr(dim.name), leftX + 18, rowY - 4);

      ctx.fillStyle = dim.colorHex;
      ctx.font = `600 13px ${MONO_FONT}`;
      ctx.fillText(
        `${dominantPole.letter} · ${tr(dominantPole.shortLabel)} ${dominantPct}%`,
        leftX + 18,
        rowY + 18
      );

      // Center-anchored bar
      const trackY = rowY - 7;
      const trackH = 11;
      drawRoundedBox(ctx, barStartX, trackY, barTrackW, trackH, 5.5, '#F3EFE7', '#E6E0D4', 1);

      // Center tick
      const centerX = barStartX + barTrackW / 2;
      ctx.fillStyle = '#D5CCB9';
      ctx.fillRect(centerX - 1, trackY, 2, trackH);

      // Directional fill
      const fillRatioLeft = isRight ? 0.5 : val;
      const fillRatioWidth = Math.max(0.02, Math.abs(val - 0.5));
      const fillX = barStartX + fillRatioLeft * barTrackW;
      const fillW = fillRatioWidth * barTrackW;
      drawRoundedBox(ctx, fillX, trackY + 1, fillW, trackH - 2, 4.5, dim.colorHex);

      // Pin dot
      const pinX = Math.min(
        barStartX + barTrackW - 5,
        Math.max(barStartX + 5, barStartX + val * barTrackW)
      );
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(pinX, trackY + trackH / 2, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = dim.colorHex;
      ctx.lineWidth = 2.4;
      ctx.stroke();

      // Pole captions under track
      ctx.font = `500 11px ${MONO_FONT}`;
      ctx.fillStyle = !isRight ? '#181614' : '#847D73';
      ctx.textAlign = 'left';
      ctx.fillText(`${dim.left.letter} ${tr(dim.left.shortLabel)} ${leftPct}%`, barStartX, rowY + 18);

      ctx.fillStyle = isRight ? '#181614' : '#847D73';
      ctx.textAlign = 'right';
      ctx.fillText(
        `${rightPct}% ${tr(dim.right.shortLabel)} ${dim.right.letter}`,
        barStartX + barTrackW,
        rowY + 18
      );
    });

    // 5. Right Column: Mini 8-Pole Radar Card
    const radarBoxX = 724;
    const radarBoxY = 116;
    const radarBoxW = 412;
    const radarBoxH = 442;
    drawRoundedBox(ctx, radarBoxX, radarBoxY, radarBoxW, radarBoxH, 20, '#FAF8F4', '#E6E0D4', 1.2);

    ctx.fillStyle = '#847D73';
    ctx.font = `600 12px ${MONO_FONT}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(
      locale === 'zh' ? '八极学格雷达图谱' : 'EIGHT-POLE RADAR SIGNATURE',
      radarBoxX + radarBoxW / 2,
      radarBoxY + 28
    );

    const cx = radarBoxX + radarBoxW / 2;
    const cy = radarBoxY + 240;
    const radius = 116;
    const labelRadius = 148;

    const poles = [
      { letter: 'S', label: tr(DIMENSIONS[0].left.shortLabel), angleDeg: -90, intensity: 1 - scores.d1, colorHex: DIMENSIONS[0].colorHex },
      { letter: 'R', label: tr(DIMENSIONS[1].left.shortLabel), angleDeg: -45, intensity: 1 - scores.d2, colorHex: DIMENSIONS[1].colorHex },
      { letter: 'T', label: tr(DIMENSIONS[2].left.shortLabel), angleDeg: 0, intensity: 1 - scores.d3, colorHex: DIMENSIONS[2].colorHex },
      { letter: 'I', label: tr(DIMENSIONS[3].left.shortLabel), angleDeg: 45, intensity: 1 - scores.d4, colorHex: DIMENSIONS[3].colorHex },
      { letter: 'D', label: tr(DIMENSIONS[0].right.shortLabel), angleDeg: 90, intensity: scores.d1, colorHex: DIMENSIONS[0].colorHex },
      { letter: 'C', label: tr(DIMENSIONS[1].right.shortLabel), angleDeg: 135, intensity: scores.d2, colorHex: DIMENSIONS[1].colorHex },
      { letter: 'P', label: tr(DIMENSIONS[2].right.shortLabel), angleDeg: 180, intensity: scores.d3, colorHex: DIMENSIONS[2].colorHex },
      { letter: 'E', label: tr(DIMENSIONS[3].right.shortLabel), angleDeg: 225, intensity: scores.d4, colorHex: DIMENSIONS[3].colorHex },
    ];

    const polar = (angleDeg: number, r: number) => {
      const rad = (angleDeg * Math.PI) / 180;
      return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
    };

    // Concentric rings
    [0.25, 0.5, 0.75, 1.0].forEach((lvl, ringIdx) => {
      ctx.beginPath();
      poles.forEach((p, idx) => {
        const pt = polar(p.angleDeg, radius * lvl);
        if (idx === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      });
      ctx.closePath();
      if (ringIdx === 1) {
        ctx.fillStyle = 'rgba(243, 239, 231, 0.45)';
        ctx.fill();
        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = '#D5CCB9';
      } else {
        ctx.setLineDash([]);
        ctx.strokeStyle = '#E6E0D4';
      }
      ctx.lineWidth = ringIdx === 3 ? 1.4 : 1;
      ctx.stroke();
    });
    ctx.setLineDash([]);

    // Spokes
    ctx.strokeStyle = '#E6E0D4';
    ctx.lineWidth = 1;
    for (let i = 0; i < 4; i++) {
      const p1 = polar(poles[i].angleDeg, radius);
      const p2 = polar(poles[i + 4].angleDeg, radius);
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
    }

    // Data polygon
    const dataPts = poles.map((p) => {
      const clamped = Math.max(0, Math.min(1, p.intensity));
      return polar(p.angleDeg, radius * (0.12 + 0.88 * clamped));
    });
    ctx.beginPath();
    dataPts.forEach((pt, idx) => {
      if (idx === 0) ctx.moveTo(pt.x, pt.y);
      else ctx.lineTo(pt.x, pt.y);
    });
    ctx.closePath();
    ctx.fillStyle = `${family.accentHex}29`;
    ctx.fill();
    ctx.strokeStyle = family.accentHex;
    ctx.lineWidth = 2.6;
    ctx.lineJoin = 'round';
    ctx.stroke();

    // Vertex dots
    dataPts.forEach((pt, idx) => {
      const pole = poles[idx];
      const isDom = pole.intensity >= 0.5;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, isDom ? 5.2 : 3.5, 0, Math.PI * 2);
      ctx.fillStyle = isDom ? pole.colorHex : '#FFFFFF';
      ctx.fill();
      ctx.strokeStyle = pole.colorHex;
      ctx.lineWidth = isDom ? 2 : 1.5;
      ctx.stroke();
    });

    // Pole perimeter labels
    poles.forEach((pole) => {
      const pos = polar(pole.angleDeg, labelRadius);
      const isDom = pole.intensity > 0.5;
      const pct = Math.round(pole.intensity * 100);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = isDom ? pole.colorHex : '#847D73';
      ctx.font = `700 13px ${MONO_FONT}`;
      ctx.fillText(`${pole.letter} ${pct}%`, pos.x, pos.y - 7);
      ctx.fillStyle = isDom ? '#181614' : '#847D73';
      ctx.font = `500 11px ${SANS_FONT}`;
      ctx.fillText(pole.label, pos.x, pos.y + 8);
    });

    // 6. Card Footer Bar
    const footerY = cardY + cardH - 58;
    ctx.strokeStyle = '#E6E0D4';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cardX + 36, footerY);
    ctx.lineTo(cardX + cardW - 36, footerY);
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#1E2D4A';
    ctx.font = `700 16px ${MONO_FONT}`;
    ctx.fillText('saattype.com', 64, footerY + 29);

    ctx.fillStyle = '#847D73';
    ctx.font = `500 13px ${SANS_FONT}`;
    const footerMeta =
      locale === 'zh'
        ? '· 60 道量表 · 四维学格模型 · 16 种学格档案'
        : '· 60 Likert Statements · 4 Cognitive Axes · 16 Academic Archetypes';
    ctx.fillText(footerMeta, 198, footerY + 29);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#56514A';
    ctx.font = `600 14px ${MONO_FONT}`;
    ctx.fillText(`SAAT · ${type.code}`, cardX + cardW - 36, footerY + 29);

    // 7. Trigger PNG download
    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `SAAT-${type.code.replace(/-/g, '')}-card.png`;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setSaved(true);
    setTimeout(() => setSaved(false), 2400);
  };

  return (
    <Button variant="outline" size="md" onClick={handleDownloadCard}>
      {saved ? <Check className="w-4 h-4 text-[#2D6A4F]" /> : <ImageDown className="w-4 h-4" />}
      <span>
        {saved ? tr(UI_COPY.result.cardSavedToast) : tr(UI_COPY.result.saveCardBtn)}
      </span>
    </Button>
  );
}
