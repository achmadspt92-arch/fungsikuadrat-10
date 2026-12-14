import React, { useMemo, useRef, useState } from 'react';

interface QuadraticGraphProps {
  a: number;
  b: number;
  c: number;
  targetCurve?: { a: number; b: number; c: number; label?: string };
  xDomain?: [number, number];
  yDomain?: [number, number];
  showVertex?: boolean;
  showSymmetryAxis?: boolean;
  showIntercepts?: boolean;
  interactiveTracer?: boolean;
  highlightPoint?: { x: number; y: number; label: string };
  xUnit?: string;
  yUnit?: string;
  compact?: boolean;
}

function formatNum(n: number): string {
  if (Math.abs(n) < 1e-9) return '0';
  const rounded = Math.round(n * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2).replace(/\.?0+$/, '');
}

function niceStep(range: number): number {
  if (range <= 12) return 1;
  if (range <= 24) return 2;
  if (range <= 60) return 5;
  if (range <= 150) return 20;
  return 50;
}

export default function QuadraticGraph({
  a,
  b,
  c,
  targetCurve,
  xDomain = [-8, 8],
  yDomain = [-8, 8],
  showVertex = true,
  showSymmetryAxis = true,
  showIntercepts = true,
  interactiveTracer = true,
  highlightPoint,
  xUnit = '',
  yUnit = '',
  compact = false,
}: QuadraticGraphProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [hoverX, setHoverX] = useState<number | null>(null);

  const width = 640;
  const height = compact ? 320 : 420;
  const pad = { top: 24, right: 24, bottom: 32, left: 40 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const [xMin, xMax] = xDomain;
  const [yMin, yMax] = yDomain;

  const toSvgX = (x: number) => pad.left + ((x - xMin) / (xMax - xMin)) * plotW;
  const toSvgY = (y: number) => pad.top + ((yMax - y) / (yMax - yMin)) * plotH;

  const evalFn = (x: number, ca: number, cb: number, cc: number) => ca * x * x + cb * x + cc;

  const buildPath = (ca: number, cb: number, cc: number) => {
    const steps = 180;
    const parts: string[] = [];
    let drawing = false;
    const yBuffer = (yMax - yMin) * 0.4;

    for (let i = 0; i <= steps; i++) {
      const x = xMin + (i / steps) * (xMax - xMin);
      const y = evalFn(x, ca, cb, cc);
      if (y >= yMin - yBuffer && y <= yMax + yBuffer) {
        const sx = toSvgX(x);
        const sy = toSvgY(y);
        parts.push(`${drawing ? 'L' : 'M'} ${sx.toFixed(2)} ${sy.toFixed(2)}`);
        drawing = true;
      } else {
        drawing = false;
      }
    }
    return parts.join(' ');
  };

  const mainPath = useMemo(() => buildPath(a, b, c), [a, b, c, xMin, xMax, yMin, yMax, height]);
  const targetPath = useMemo(
    () => (targetCurve ? buildPath(targetCurve.a, targetCurve.b, targetCurve.c) : ''),
    [targetCurve, xMin, xMax, yMin, yMax, height]
  );

  const isQuadratic = Math.abs(a) > 1e-6;
  const discriminant = b * b - 4 * a * c;
  const xp = isQuadratic ? -b / (2 * a) : 0;
  const yp = isQuadratic ? evalFn(xp, a, b, c) : c;

  const roots = useMemo(() => {
    if (!isQuadratic || discriminant < -1e-9) return [];
    if (Math.abs(discriminant) <= 1e-9) return [xp];
    const sq = Math.sqrt(discriminant);
    return [(-b - sq) / (2 * a), (-b + sq) / (2 * a)].sort((u, v) => u - v);
  }, [a, b, c, discriminant, isQuadratic, xp]);

  const xTicks = useMemo(() => {
    const step = niceStep(xMax - xMin);
    const arr: number[] = [];
    const start = Math.ceil(xMin / step) * step;
    for (let v = start; v <= xMax; v += step) {
      arr.push(Number(v.toFixed(4)));
    }
    return arr;
  }, [xMin, xMax]);

  const yTicks = useMemo(() => {
    const step = niceStep(yMax - yMin);
    const arr: number[] = [];
    const start = Math.ceil(yMin / step) * step;
    for (let v = start; v <= yMax; v += step) {
      arr.push(Number(v.toFixed(4)));
    }
    return arr;
  }, [yMin, yMax]);

  const axisXZeroY = toSvgY(0);
  const axisYZeroX = toSvgX(0);
  const xAxisVisible = axisXZeroY >= pad.top && axisXZeroY <= pad.top + plotH;
  const yAxisVisible = axisYZeroX >= pad.left && axisYZeroX <= pad.left + plotW;

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!interactiveTracer || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * width;
    if (relX < pad.left || relX > pad.left + plotW) {
      setHoverX(null);
      return;
    }
    const mathX = xMin + ((relX - pad.left) / plotW) * (xMax - xMin);
    const snapped = Math.round(mathX * 10) / 10;
    setHoverX(snapped);
  };

  const hoverY = hoverX !== null ? evalFn(hoverX, a, b, c) : null;

  return (
    <div className="w-full">
      <div className="relative rounded-xl border border-slate-200 bg-white overflow-hidden">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto block touch-none select-none cursor-crosshair"
          onPointerDown={handlePointerMove}
          onPointerMove={handlePointerMove}
          onPointerLeave={() => setHoverX(null)}
          role="img"
          aria-label={`Grafik fungsi kuadrat f(x) = ${a}x^2 + ${b}x + ${c}`}
        >
          <defs>
            <clipPath id={`plot-clip-${height}`}>
              <rect x={pad.left} y={pad.top} width={plotW} height={plotH} />
            </clipPath>
          </defs>

          {/* Plot Background */}
          <rect x={pad.left} y={pad.top} width={plotW} height={plotH} fill="#F8FAFC" />

          {/* Grid Lines */}
          {xTicks.map((t) => {
            const sx = toSvgX(t);
            return (
              <g key={`gx-${t}`}>
                <line
                  x1={sx}
                  y1={pad.top}
                  x2={sx}
                  y2={pad.top + plotH}
                  stroke={Math.abs(t) < 1e-6 ? '#94A3B8' : '#E2E8F0'}
                  strokeWidth={Math.abs(t) < 1e-6 ? 1.5 : 1}
                />
                {t !== 0 && (
                  <text
                    x={sx}
                    y={pad.top + plotH + 18}
                    textAnchor="middle"
                    fontSize="10.5"
                    fill="#64748B"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {formatNum(t)}
                  </text>
                )}
              </g>
            );
          })}

          {yTicks.map((t) => {
            const sy = toSvgY(t);
            return (
              <g key={`gy-${t}`}>
                <line
                  x1={pad.left}
                  y1={sy}
                  x2={pad.left + plotW}
                  y2={sy}
                  stroke={Math.abs(t) < 1e-6 ? '#94A3B8' : '#E2E8F0'}
                  strokeWidth={Math.abs(t) < 1e-6 ? 1.5 : 1}
                />
                {t !== 0 && (
                  <text
                    x={pad.left - 8}
                    y={sy + 3.5}
                    textAnchor="end"
                    fontSize="10.5"
                    fill="#64748B"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {formatNum(t)}
                  </text>
                )}
              </g>
            );
          })}

          {/* Primary Axes */}
          {xAxisVisible && (
            <line
              x1={pad.left}
              y1={axisXZeroY}
              x2={pad.left + plotW}
              y2={axisXZeroY}
              stroke="#475569"
              strokeWidth="1.75"
            />
          )}
          {yAxisVisible && (
            <line
              x1={axisYZeroX}
              y1={pad.top}
              x2={axisYZeroX}
              y2={pad.top + plotH}
              stroke="#475569"
              strokeWidth="1.75"
            />
          )}

          {/* Axis Labels */}
          <text
            x={pad.left + plotW - 4}
            y={xAxisVisible ? axisXZeroY - 7 : pad.top + plotH - 6}
            textAnchor="end"
            fontSize="11"
            fontWeight="600"
            fill="#334155"
          >
            x{xUnit ? ` (${xUnit})` : ''}
          </text>
          <text
            x={yAxisVisible ? axisYZeroX + 8 : pad.left + 8}
            y={pad.top + 14}
            textAnchor="start"
            fontSize="11"
            fontWeight="600"
            fill="#334155"
          >
            y{yUnit ? ` (${yUnit})` : ''}
          </text>

          {/* Clipped Curve Layer */}
          <g clipPath={`url(#plot-clip-${height})`}>
            {/* Target curve if challenge active */}
            {targetCurve && targetPath && (
              <path
                d={targetPath}
                fill="none"
                stroke="#D97706"
                strokeWidth="3"
                strokeDasharray="7 5"
                strokeLinecap="round"
              />
            )}

            {/* Symmetry Axis */}
            {isQuadratic && showSymmetryAxis && xp >= xMin && xp <= xMax && (
              <line
                x1={toSvgX(xp)}
                y1={pad.top}
                x2={toSvgX(xp)}
                y2={pad.top + plotH}
                stroke="#0284C7"
                strokeWidth="1.5"
                strokeDasharray="5 5"
              />
            )}

            {/* Main Curve */}
            <path
              d={mainPath}
              fill="none"
              stroke={isQuadratic ? '#2563EB' : '#E11D48'}
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Intercepts */}
            {showIntercepts && c >= yMin && c <= yMax && (
              <g>
                <circle
                  cx={toSvgX(0)}
                  cy={toSvgY(c)}
                  r="5"
                  fill="#059669"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />
              </g>
            )}

            {showIntercepts &&
              roots.map((rx, idx) =>
                rx >= xMin && rx <= xMax ? (
                  <g key={`root-${idx}`}>
                    <circle
                      cx={toSvgX(rx)}
                      cy={toSvgY(0)}
                      r="5"
                      fill="#7C3AED"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                    />
                  </g>
                ) : null
              )}

            {/* Vertex */}
            {isQuadratic && showVertex && xp >= xMin && xp <= xMax && yp >= yMin && yp <= yMax && (
              <g>
                <circle
                  cx={toSvgX(xp)}
                  cy={toSvgY(yp)}
                  r="6.5"
                  fill="#E11D48"
                  stroke="#FFFFFF"
                  strokeWidth="2.2"
                />
                <rect
                  x={Math.min(toSvgX(xp) + 8, pad.left + plotW - 115)}
                  y={
                    yp > (yMin + yMax) / 2
                      ? Math.max(toSvgY(yp) - 28, pad.top + 4)
                      : Math.min(toSvgY(yp) + 8, pad.top + plotH - 24)
                  }
                  width="110"
                  height="22"
                  rx="6"
                  fill="#0F172A"
                  opacity="0.88"
                />
                <text
                  x={Math.min(toSvgX(xp) + 14, pad.left + plotW - 109)}
                  y={
                    (yp > (yMin + yMax) / 2
                      ? Math.max(toSvgY(yp) - 28, pad.top + 4)
                      : Math.min(toSvgY(yp) + 8, pad.top + plotH - 24)) + 14.5
                  }
                  fontSize="10.5"
                  fill="#FFFFFF"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  P({formatNum(xp)}, {formatNum(yp)})
                </text>
              </g>
            )}

            {/* Highlighted HOTS or example point */}
            {highlightPoint && (
              <g>
                <circle
                  cx={toSvgX(highlightPoint.x)}
                  cy={toSvgY(highlightPoint.y)}
                  r="6"
                  fill="#D97706"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />
                <text
                  x={toSvgX(highlightPoint.x) + 8}
                  y={toSvgY(highlightPoint.y) - 8}
                  fontSize="11"
                  fontWeight="600"
                  fill="#92400E"
                >
                  {highlightPoint.label}
                </text>
              </g>
            )}

            {/* Interactive Hover Crosshair */}
            {interactiveTracer &&
              hoverX !== null &&
              hoverY !== null &&
              hoverY >= yMin &&
              hoverY <= yMax && (
                <g>
                  <line
                    x1={toSvgX(hoverX)}
                    y1={pad.top}
                    x2={toSvgX(hoverX)}
                    y2={pad.top + plotH}
                    stroke="#64748B"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                  <circle
                    cx={toSvgX(hoverX)}
                    cy={toSvgY(hoverY)}
                    r="5.5"
                    fill="#2563EB"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                </g>
              )}
          </g>

          {/* Plot Border */}
          <rect
            x={pad.left}
            y={pad.top}
            width={plotW}
            height={plotH}
            fill="none"
            stroke="#CBD5E1"
            strokeWidth="1"
          />
        </svg>

        {/* Interactive Tracer Readout Footer */}
        <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-blue-600 inline-block" />
              <span>Kurva f(x)</span>
            </span>
            {showVertex && isQuadratic && (
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-600 inline-block" />
                <span>Titik Puncak</span>
              </span>
            )}
            {showIntercepts && (
              <>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 inline-block" />
                  <span>Potong Y</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-violet-600 inline-block" />
                  <span>Potong X</span>
                </span>
              </>
            )}
            {targetCurve && (
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-0.5 border-t-2 border-dashed border-amber-600 inline-block" />
                <span>{targetCurve.label || 'Target Kurva'}</span>
              </span>
            )}
          </div>

          <div className="font-mono tabular-nums text-slate-700 font-medium">
            {!isQuadratic ? (
              <span className="text-rose-700">
                a = 0 → Garis linear (bukan fungsi kuadrat)
              </span>
            ) : hoverX !== null && hoverY !== null ? (
              <span>
                Titik aktif: ({formatNum(hoverX)}
                {xUnit ? ` ${xUnit}` : ''}, {formatNum(hoverY)}
                {yUnit ? ` ${yUnit}` : ''})
              </span>
            ) : (
              <span className="text-slate-500">Arahkan kursor ke grafik untuk membaca koordinat</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
