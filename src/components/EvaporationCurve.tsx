import React, { useMemo, useState } from 'react';
import { Clock } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { localizeProduct, UI_COPY } from '../data/i18n';
import type { Product } from '../types/catalog';

const HOURS = [0, 1, 2, 4, 6, 8, 10, 12];
const WIDTH = 520;
const HEIGHT = 185;
const PAD_X = 28;
const PAD_TOP = 18;
const PAD_BOTTOM = 28;

function buildSmoothPath(values: number[]): string {
  const plotW = WIDTH - PAD_X * 2;
  const plotH = HEIGHT - PAD_TOP - PAD_BOTTOM;

  const pts = values.map((v, i) => ({
    x: PAD_X + (HOURS[i] / 12) * plotW,
    y: PAD_TOP + plotH - (v / 100) * plotH
  }));

  if (pts.length < 2) return '';
  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i];
    const p1 = pts[i + 1];
    const cx = ((p0.x + p1.x) / 2).toFixed(1);
    d += ` C ${cx} ${p0.y.toFixed(1)}, ${cx} ${p1.y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
  }
  return d;
}

function interpolateAtHour(values: number[], hour: number): number {
  for (let i = 0; i < HOURS.length - 1; i++) {
    const h0 = HOURS[i];
    const h1 = HOURS[i + 1];
    if (hour >= h0 && hour <= h1) {
      const t = (hour - h0) / (h1 - h0);
      return Math.round(values[i] + (values[i + 1] - values[i]) * t);
    }
  }
  return values[values.length - 1];
}

interface EvaporationCurveProps {
  product: Product;
}

export const EvaporationCurve: React.FC<EvaporationCurveProps> = ({ product }) => {
  const { lang } = useStore();
  const [hour, setHour] = useState<number>(2);

  const t = UI_COPY[lang];
  const loc = localizeProduct(product, lang);

  const { topPath, heartPath, basePath, markerX } = useMemo(() => {
    const plotW = WIDTH - PAD_X * 2;
    return {
      topPath: buildSmoothPath(product.evaporation.top),
      heartPath: buildSmoothPath(product.evaporation.heart),
      basePath: buildSmoothPath(product.evaporation.base),
      markerX: PAD_X + (hour / 12) * plotW
    };
  }, [product, hour]);

  const topVal = interpolateAtHour(product.evaporation.top, hour);
  const heartVal = interpolateAtHour(product.evaporation.heart, hour);
  const baseVal = interpolateAtHour(product.evaporation.base, hour);

  const dominantStage =
    topVal >= heartVal && topVal >= baseVal
      ? { label: t.evaporation.stageTop, notes: loc.notes.top }
      : heartVal >= baseVal
        ? { label: t.evaporation.stageHeart, notes: loc.notes.heart }
        : { label: t.evaporation.stageBase, notes: loc.notes.base };

  return (
    <div className="rounded-[24px] border hairline-border bg-linen/80 dark:bg-cedar/80 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-sage dark:text-amberbrass flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            <span>{t.evaporation.title}</span>
          </p>
          <p className="text-xs text-umber dark:text-lichen mt-0.5">
            {loc.evaporation.concentrationPercent} · {loc.evaporation.sillageLabel}
          </p>
        </div>

        <div className="px-3 py-1 rounded-full bg-alabaster dark:bg-pine border hairline-border font-mono text-xs text-espresso dark:text-parchment">
          {t.evaporation.hourLabel}{' '}
          <strong className="text-terracotta dark:text-amberbrass">
            {hour}
            {t.evaporation.hourUnit}
          </strong>
        </div>
      </div>

      {/* SVG Chart (kept LTR so 0h -> 12h timeline matches slider direction) */}
      <div className="w-full overflow-hidden" dir="ltr">
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          className="w-full h-auto"
          role="img"
          aria-label={`${t.evaporation.title} — ${loc.displayName}`}
        >
          {[0.25, 0.5, 0.75, 1].map((ratio) => {
            const y = PAD_TOP + (HEIGHT - PAD_TOP - PAD_BOTTOM) * (1 - ratio);
            return (
              <line
                key={ratio}
                x1={PAD_X}
                y1={y}
                x2={WIDTH - PAD_X}
                y2={y}
                stroke="currentColor"
                strokeOpacity="0.09"
                strokeDasharray="3 5"
                className="text-espresso dark:text-parchment"
              />
            );
          })}

          <line
            x1={PAD_X}
            y1={HEIGHT - PAD_BOTTOM}
            x2={WIDTH - PAD_X}
            y2={HEIGHT - PAD_BOTTOM}
            stroke="currentColor"
            strokeOpacity="0.2"
            className="text-espresso dark:text-parchment"
          />

          <path d={topPath} fill="none" stroke="#C27466" strokeWidth="2.4" strokeLinecap="round" />
          <path
            d={heartPath}
            fill="none"
            stroke="#4A5D4E"
            strokeWidth="2.6"
            strokeLinecap="round"
            className="dark:stroke-sage-glow"
          />
          <path
            d={basePath}
            fill="none"
            stroke="#B56A4C"
            strokeWidth="2.6"
            strokeLinecap="round"
            className="dark:stroke-amberbrass"
          />

          <line
            x1={markerX}
            y1={PAD_TOP - 4}
            x2={markerX}
            y2={HEIGHT - PAD_BOTTOM}
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="3 3"
            className="text-espresso/70 dark:text-parchment/70"
          />

          {[0, 2, 4, 6, 8, 10, 12].map((h) => {
            const x = PAD_X + (h / 12) * (WIDTH - PAD_X * 2);
            return (
              <text
                key={h}
                x={x}
                y={HEIGHT - 8}
                textAnchor="middle"
                className="fill-umber dark:fill-lichen font-mono text-[10px]"
              >
                {h}
                {t.evaporation.hourUnit}
              </text>
            );
          })}
        </svg>
      </div>

      {/* Interactive Time Scrubber */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-umber dark:text-lichen">
          <span>{t.evaporation.slidePrompt}</span>
          <span>
            {t.evaporation.peakPrefix} {loc.evaporation.peakHour}
          </span>
        </div>
        <div dir="ltr">
          <input
            type="range"
            min={0}
            max={12}
            step={0.5}
            value={hour}
            onChange={(e) => setHour(parseFloat(e.target.value))}
            aria-label={t.evaporation.slidePrompt}
            className="w-full evap-slider"
          />
        </div>
      </div>

      {/* Live Intensity Readout */}
      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="rounded-2xl bg-alabaster dark:bg-pine border hairline-border p-2.5">
          <span className="inline-block w-2 h-2 rounded-full bg-[#C27466] me-1.5" />
          <span className="font-mono text-[10px] uppercase tracking-wider text-umber dark:text-lichen">
            {t.evaporation.top}
          </span>
          <p className="font-mono text-sm font-semibold text-espresso dark:text-parchment mt-0.5">
            {topVal}%
          </p>
        </div>
        <div className="rounded-2xl bg-alabaster dark:bg-pine border hairline-border p-2.5">
          <span className="inline-block w-2 h-2 rounded-full bg-sage dark:bg-sage-glow me-1.5" />
          <span className="font-mono text-[10px] uppercase tracking-wider text-umber dark:text-lichen">
            {t.evaporation.heart}
          </span>
          <p className="font-mono text-sm font-semibold text-espresso dark:text-parchment mt-0.5">
            {heartVal}%
          </p>
        </div>
        <div className="rounded-2xl bg-alabaster dark:bg-pine border hairline-border p-2.5">
          <span className="inline-block w-2 h-2 rounded-full bg-terracotta dark:bg-amberbrass me-1.5" />
          <span className="font-mono text-[10px] uppercase tracking-wider text-umber dark:text-lichen">
            {t.evaporation.base}
          </span>
          <p className="font-mono text-sm font-semibold text-espresso dark:text-parchment mt-0.5">
            {baseVal}%
          </p>
        </div>
      </div>

      {/* Active Notes on Skin */}
      <div className="pt-2 border-t hairline-border flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-sage dark:text-amberbrass">
          {t.evaporation.atPrefix} {hour}
          {t.evaporation.hourUnit} — {dominantStage.label}:
        </span>
        <span className="text-espresso dark:text-parchment font-medium">
          {dominantStage.notes.join(' · ')}
        </span>
      </div>
    </div>
  );
};
