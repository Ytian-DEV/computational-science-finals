import React, { useEffect, useRef } from 'react';
import { PlotSpec } from '../types/exam';

interface TargetPlotPreviewProps {
  spec: PlotSpec;
  caption?: string;
}

// Generic RK4 integrator for small ODE systems in JS for instant crisp previews
function rk4(
  deriv: (y: number[], t: number) => number[],
  y0: number[],
  t0: number,
  t1: number,
  steps: number
): { t: number[]; y: number[][] } {
  const dt = (t1 - t0) / steps;
  const t: number[] = new Array(steps + 1);
  const y: number[][] = new Array(steps + 1);
  let state = [...y0];
  let currT = t0;
  t[0] = currT;
  y[0] = [...state];

  for (let i = 0; i < steps; i++) {
    const k1 = deriv(state, currT);
    const s2 = state.map((v, j) => v + 0.5 * dt * k1[j]);
    const k2 = deriv(s2, currT + 0.5 * dt);
    const s3 = state.map((v, j) => v + 0.5 * dt * k2[j]);
    const k3 = deriv(s3, currT + 0.5 * dt);
    const s4 = state.map((v, j) => v + dt * k3[j]);
    const k4 = deriv(s4, currT + dt);

    state = state.map((v, j) => v + (dt / 6) * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j]));
    currT += dt;
    t[i + 1] = currT;
    y[i + 1] = [...state];
  }
  return { t, y };
}

function besselJ(n: number, x: number): number {
  let sum = 0;
  const terms = 22;
  let factK = 1;
  let factNK = 1;
  for (let i = 1; i <= n; i++) factNK *= i;
  for (let k = 0; k < terms; k++) {
    if (k > 0) {
      factK *= k;
      factNK *= n + k;
    }
    const term = (Math.pow(-1, k) * Math.pow(x / 2, 2 * k + n)) / (factK * factNK);
    sum += term;
  }
  return sum;
}

function drawAxesBox(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  title: string,
  xLabel: string,
  yLabel: string
) {
  ctx.strokeStyle = '#374151';
  ctx.lineWidth = 1;
  ctx.strokeRect(x, y, w, h);

  ctx.fillStyle = '#111827';
  ctx.font = '600 10px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(title, x + w / 2, y - 6);

  ctx.fillStyle = '#6b7280';
  ctx.font = '10px Inter, sans-serif';
  ctx.fillText(xLabel, x + w / 2, y + h + 15);

  ctx.save();
  ctx.translate(x - 14, y + h / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillText(yLabel, 0, 0);
  ctx.restore();
}

function plotSeries(
  ctx: CanvasRenderingContext2D,
  xs: number[],
  ys: number[],
  box: { x: number; y: number; w: number; h: number },
  xMin: number,
  xMax: number,
  yMin: number,
  yMax: number,
  color: string,
  lineWidth = 1.4
) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(box.x, box.y, box.w, box.h);
  ctx.clip();
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.beginPath();
  for (let i = 0; i < xs.length; i++) {
    const px = box.x + ((xs[i] - xMin) / (xMax - xMin || 1)) * box.w;
    const py = box.y + box.h - ((ys[i] - yMin) / (yMax - yMin || 1)) * box.h;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();
  ctx.restore();
}

function draw3DSubplots(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  datasets: { pts: number[][]; color: string; title: string }[]
) {
  const panelW = (W - 40) / 3;
  datasets.forEach((ds, idx) => {
    const ox = 20 + idx * panelW + panelW / 2;
    const oy = H / 2 + 12;
    const scale = Math.min(panelW, H) * 0.0175;

    // Normalize center
    let mx = 0,
      my = 0,
      mz = 0;
    ds.pts.forEach(([px, py, pz]) => {
      mx += px;
      my += py;
      mz += pz;
    });
    mx /= ds.pts.length;
    my /= ds.pts.length;
    mz /= ds.pts.length;

    // Draw subtle 3D bounding grid
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 0.8;
    const boxSize = panelW * 0.36;
    ctx.strokeRect(ox - boxSize, oy - boxSize * 0.85, boxSize * 2, boxSize * 1.7);

    ctx.fillStyle = '#374151';
    ctx.font = '600 10px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(ds.title, ox, 18);

    // 3D projection: azimuth ~ 40deg, elevation ~ 25deg
    const az = 0.72;
    const el = 0.42;
    const ca = Math.cos(az),
      sa = Math.sin(az);
    const ce = Math.cos(el),
      se = Math.sin(el);

    ctx.strokeStyle = ds.color;
    ctx.globalAlpha = 0.75;
    ctx.lineWidth = 1.05;
    ctx.beginPath();
    ds.pts.forEach(([x, y, z], i) => {
      const dx = x - mx;
      const dy = y - my;
      const dz = z - mz;
      const rx = dx * ca - dy * sa;
      const ry = (dx * sa + dy * ca) * se + dz * ce;
      const sx = ox + rx * scale;
      const sy = oy - ry * scale;
      if (i === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    });
    ctx.stroke();
    ctx.globalAlpha = 1;
  });
}

export const TargetPlotPreview: React.FC<TargetPlotPreviewProps> = ({ spec, caption }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const W = 680;
    const H = spec.kind === 'wave_fft' ? 320 : 230;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    canvas.style.width = '100%';
    canvas.style.height = 'auto';

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.scale(dpr, dpr);

    // White plot background (matches Jupyter [Out] paper look)
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, H);

    if (spec.kind === 'lorenz3d') {
      const makeLorenz = (s: number, r: number, b: number) =>
        rk4(
          ([x, y, z]) => [s * (y - x), x * (r - z) - y, x * y - b * z],
          [1, 1, 1],
          0,
          25,
          3500
        ).y;
      draw3DSubplots(ctx, W, H, [
        { pts: makeLorenz(8, 28, 8 / 3), color: '#dc2626', title: 'Attractor 1 (σ, ρ, β)' },
        { pts: makeLorenz(8, 28, 0.6 * (8 / 3)), color: '#2563eb', title: 'Attractor 2 (σ, ρ, 0.6β)' },
        { pts: makeLorenz(16, 28, 0.6 * (8 / 3)), color: '#16a34a', title: 'Attractor 3 (2σ, ρ, 0.6β)' },
      ]);
      return;
    }

    if (spec.kind === 'rossler3d') {
      const makeRossler = (a: number, b: number, c: number) =>
        rk4(
          ([x, y, z]) => [-y - z, x + a * y, b + z * (x - c)],
          [0.1, 0, 0],
          0,
          75,
          3600
        ).y;
      draw3DSubplots(ctx, W, H, [
        { pts: makeRossler(0.2, 0.2, 4.0), color: '#dc2626', title: 'Rössler (c = 4.0)' },
        { pts: makeRossler(0.2, 0.2, 5.7), color: '#2563eb', title: 'Rössler (c = 5.7)' },
        { pts: makeRossler(0.2, 0.2, 8.5), color: '#16a34a', title: 'Rössler (c = 8.5)' },
      ]);
      return;
    }

    if (spec.kind === 'lotka_volterra') {
      const sol = rk4(([u, v]) => [1.1 * u - 0.4 * u * v, 0.1 * u * v - 0.4 * v], [10, 5], 0, 30, 800);
      const u = sol.y.map((p) => p[0]);
      const v = sol.y.map((p) => p[1]);
      const b1 = { x: 46, y: 26, w: 280, h: 170 };
      const b2 = { x: 380, y: 26, w: 270, h: 170 };
      drawAxesBox(ctx, b1.x, b1.y, b1.w, b1.h, 'Population vs Time', 'Time t', 'Population');
      plotSeries(ctx, sol.t, u, b1, 0, 30, 0, Math.max(...u) * 1.1, '#2563eb', 1.6);
      plotSeries(ctx, sol.t, v, b1, 0, 30, 0, Math.max(...u) * 1.1, '#dc2626', 1.6);

      drawAxesBox(ctx, b2.x, b2.y, b2.w, b2.h, 'Phase Portrait (Prey vs Predator)', 'Prey x', 'Predator y');
      plotSeries(ctx, u, v, b2, 0, Math.max(...u) * 1.1, 0, Math.max(...v) * 1.15, '#16a34a', 1.5);
      return;
    }

    if (spec.kind === 'damped_oscillator') {
      const cases = [
        { c: 0.4, color: '#2563eb', label: 'Underdamped' },
        { c: 4.0, color: '#16a34a', label: 'Critical' },
        { c: 7.0, color: '#dc2626', label: 'Overdamped' },
      ];
      const box = { x: 54, y: 28, w: 590, h: 168 };
      drawAxesBox(ctx, box.x, box.y, box.w, box.h, 'Damped Harmonic Oscillator (3 Regimes)', 'Time t', 'Displacement x(t)');
      cases.forEach((cs) => {
        const sol = rk4(([x, v]) => [v, -cs.c * v - 4 * x], [1, 0], 0, 10, 600);
        plotSeries(ctx, sol.t, sol.y.map((p) => p[0]), box, 0, 10, -0.8, 1.1, cs.color, 1.7);
      });
      return;
    }

    if (spec.kind === 'bessel_modes') {
      const box = { x: 54, y: 28, w: 590, h: 168 };
      drawAxesBox(ctx, box.x, box.y, box.w, box.h, 'Bessel Functions of First Kind J₀(x), J₁(x), J₂(x)', 'x', 'Jₙ(x)');
      const xs = Array.from({ length: 200 }, (_, i) => (i / 199) * 15);
      const cols = ['#2563eb', '#dc2626', '#16a34a'];
      [0, 1, 2].forEach((n, idx) => {
        const ys = xs.map((xv) => besselJ(n, xv));
        plotSeries(ctx, xs, ys, box, 0, 15, -0.5, 1.05, cols[idx], 1.7);
      });
      return;
    }

    if (spec.kind === 'van_der_pol') {
      const mus = [0.5, 2.0, 5.0];
      const cols = ['#2563eb', '#16a34a', '#dc2626'];
      const b1 = { x: 46, y: 28, w: 300, h: 168 };
      const b2 = { x: 386, y: 28, w: 264, h: 168 };
      drawAxesBox(ctx, b1.x, b1.y, b1.w, b1.h, 'Van der Pol x(t)', 'Time t', 'x(t)');
      drawAxesBox(ctx, b2.x, b2.y, b2.w, b2.h, 'Limit Cycles (x vs dx/dt)', 'x', 'dx/dt');
      mus.forEach((mu, i) => {
        const sol = rk4(([x, v]) => [v, mu * (1 - x * x) * v - x], [2, 0], 0, 25, 1600);
        plotSeries(ctx, sol.t, sol.y.map((p) => p[0]), b1, 0, 25, -2.5, 2.5, cols[i], 1.4);
        plotSeries(ctx, sol.y.map((p) => p[0]), sol.y.map((p) => p[1]), b2, -2.5, 2.5, -8, 8, cols[i], 1.3);
      });
      return;
    }

    if (spec.kind === 'sir_epidemic') {
      const sol = rk4(([s, i]) => [-0.35 * s * i, 0.35 * s * i - 0.1 * i, 0.1 * i], [0.99, 0.01, 0], 0, 60, 600);
      const box = { x: 54, y: 28, w: 590, h: 168 };
      drawAxesBox(ctx, box.x, box.y, box.w, box.h, 'SIR Epidemic Model Trajectories (S, I, R)', 'Days t', 'Fraction of Population');
      plotSeries(ctx, sol.t, sol.y.map((p) => p[0]), box, 0, 60, 0, 1.05, '#2563eb', 1.8);
      plotSeries(ctx, sol.t, sol.y.map((p) => p[1]), box, 0, 60, 0, 1.05, '#dc2626', 1.8);
      plotSeries(ctx, sol.t, sol.y.map((p) => p[2]), box, 0, 60, 0, 1.05, '#16a34a', 1.8);
      return;
    }

    if (spec.kind === 'coupled_springs') {
      const box = { x: 54, y: 28, w: 590, h: 168 };
      drawAxesBox(ctx, box.x, box.y, box.w, box.h, 'Coupled 3-Mass Static Equilibrium & Mode Shape', 'Mass Index (m₁, m₂, m₃)', 'Displacement u');
      const xs = [1, 2, 3];
      const uStatic = [0.22, 0.48, 0.65];
      const mode1 = [0.33, 0.59, 0.73];
      plotSeries(ctx, xs, uStatic, box, 0.7, 3.3, 0, 0.9, '#111827', 2.0);
      plotSeries(ctx, xs, mode1, box, 0.7, 3.3, 0, 0.9, '#2563eb', 1.6);
      xs.forEach((xv, i) => {
        const px = box.x + ((xv - 0.7) / 2.6) * box.w;
        const py = box.y + box.h - (uStatic[i] / 0.9) * box.h;
        ctx.fillStyle = '#111827';
        ctx.beginPath();
        ctx.arc(px, py, 4.5, 0, Math.PI * 2);
        ctx.fill();
      });
      return;
    }

    if (spec.kind === 'duffing') {
      const sol = rk4(
        ([x, v], t) => [v, -0.2 * v + x - x * x * x + 0.3 * Math.cos(1.2 * t)],
        [1, 0],
        0,
        60,
        2400
      );
      const b1 = { x: 46, y: 28, w: 300, h: 168 };
      const b2 = { x: 386, y: 28, w: 264, h: 168 };
      drawAxesBox(ctx, b1.x, b1.y, b1.w, b1.h, 'Duffing Forced Oscillator x(t)', 'Time t', 'x(t)');
      drawAxesBox(ctx, b2.x, b2.y, b2.w, b2.h, 'Duffing Phase Space', 'x', 'dx/dt');
      plotSeries(ctx, sol.t, sol.y.map((p) => p[0]), b1, 0, 60, -1.6, 1.6, '#2563eb', 1.3);
      plotSeries(ctx, sol.y.map((p) => p[0]), sol.y.map((p) => p[1]), b2, -1.6, 1.6, -1.5, 1.5, '#dc2626', 1.1);
      return;
    }

    if (spec.kind === 'nonlinear_pendulum') {
      const box = { x: 54, y: 28, w: 590, h: 168 };
      drawAxesBox(ctx, box.x, box.y, box.w, box.h, 'Damped Nonlinear Pendulum θ(t) — 3 Initial Angles', 'Time t', 'Angle θ (rad)');
      const inits = [0.5, 1.5, 2.8];
      const cols = ['#2563eb', '#16a34a', '#dc2626'];
      inits.forEach((th0, idx) => {
        const sol = rk4(([th, w]) => [w, -0.25 * w - 9.81 * Math.sin(th)], [th0, 0], 0, 12, 800);
        plotSeries(ctx, sol.t, sol.y.map((p) => p[0]), box, 0, 12, -3.2, 3.2, cols[idx], 1.6);
      });
      return;
    }

    if (spec.kind === 'wave_fft') {
      const sr = spec.sr ?? 1000;
      const xlim = spec.xlim ?? 25;
      const N = sr;
      const t = Array.from({ length: N }, (_, i) => i / sr);
      const x = t.map((tv) => {
        if (spec.amModulated) {
          const { fc, fm, m } = spec.amModulated;
          return (1 + m * Math.cos(2 * Math.PI * fm * tv)) * Math.sin(2 * Math.PI * fc * tv);
        }
        let s = 0;
        spec.frequencies.forEach((f, idx) => {
          const amp = spec.amplitudes[idx] ?? 1;
          s += spec.useCosine ? amp * Math.cos(2 * Math.PI * f * tv) : amp * Math.sin(2 * Math.PI * f * tv);
        });
        if (spec.mixedCosineFreqs) {
          spec.mixedCosineFreqs.forEach((f, idx) => {
            s += (1 / (idx + 2)) * Math.cos(2 * Math.PI * f * tv);
          });
        }
        return s;
      });

      const minX = Math.min(...x);
      const maxX = Math.max(...x);
      const pad = (maxX - minX) * 0.12 || 0.5;

      const topBox = { x: 52, y: 22, w: 598, h: 112 };
      const botBox = { x: 52, y: 176, w: 598, h: 116 };

      drawAxesBox(ctx, topBox.x, topBox.y, topBox.w, topBox.h, `${spec.title} — Time Domain`, 'time (s)', 'Amplitude');
      plotSeries(ctx, t, x, topBox, 0, 1, minX - pad, maxX + pad, '#111827', 1.4);

      drawAxesBox(ctx, botBox.x, botBox.y, botBox.w, botBox.h, 'FFT Amplitude Spectrum |X(freq)|', 'freq (Hz)', 'FFT Amplitude');

      // Compute exact DFT magnitudes for integer bins 0..xlim
      const bins: { f: number; mag: number }[] = [];
      let maxMag = 1;
      for (let k = 0; k <= xlim; k++) {
        let re = 0;
        let im = 0;
        for (let n = 0; n < N; n++) {
          const ang = (-2 * Math.PI * k * n) / N;
          re += x[n] * Math.cos(ang);
          im += x[n] * Math.sin(ang);
        }
        const mag = Math.hypot(re, im);
        if (mag > maxMag) maxMag = mag;
        bins.push({ f: k, mag });
      }

      // Draw stems
      bins.forEach(({ f, mag }) => {
        const px = botBox.x + (f / xlim) * botBox.w;
        const barH = (mag / (maxMag * 1.12)) * botBox.h;
        const py = botBox.y + botBox.h - barH;
        const isCutoff = spec.cutoffHz !== undefined && f > spec.cutoffHz;
        ctx.strokeStyle = isCutoff ? '#9ca3af' : '#111827';
        ctx.lineWidth = mag > maxMag * 0.03 ? 1.8 : 0.8;
        ctx.beginPath();
        ctx.moveTo(px, botBox.y + botBox.h);
        ctx.lineTo(px, py);
        ctx.stroke();

        if (mag > maxMag * 0.03) {
          ctx.fillStyle = isCutoff ? '#9ca3af' : '#111827';
          ctx.beginPath();
          ctx.arc(px, py, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // X-axis ticks on FFT
      ctx.fillStyle = '#6b7280';
      ctx.font = '9px JetBrains Mono, monospace';
      ctx.textAlign = 'center';
      const step = xlim <= 25 ? 5 : 10;
      for (let f = 0; f <= xlim; f += step) {
        const px = botBox.x + (f / xlim) * botBox.w;
        ctx.fillText(String(f), px, botBox.y + botBox.h + 10);
      }
    }
  }, [spec]);

  return (
    <div className="rounded-xl border border-neutral-200 bg-white p-3 dark:border-neutral-800 dark:bg-neutral-900">
      <div className="mb-2 flex items-center justify-between text-[11px] font-medium uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
        <span>[Out] Target Expected Output</span>
        <span className="font-mono text-[10px] text-neutral-400">Reference Plot</span>
      </div>
      <div className="overflow-hidden rounded-lg border border-neutral-100 bg-white">
        <canvas ref={canvasRef} className="block w-full" />
      </div>
      {caption && <p className="mt-2 text-xs text-neutral-500 dark:text-neutral-400">{caption}</p>}
    </div>
  );
};
