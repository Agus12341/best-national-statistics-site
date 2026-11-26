// Canvas charts drawn with plain JavaScript, no library.
// Every chart function takes a canvas element and a data array and draws
// axes, labels and the data. Charts redraw on window resize via main.js.

const INK = "#1c2b33";
const MUTED = "#5c6f78";
const GRID = "#d9e2e5";
const TEAL = "#0f766e";
const AMBER = "#c47b12";
const LIGHT_TEAL = "#99d5cf";

function setupCanvas(canvas) {
  const ratio = window.devicePixelRatio || 1;
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  const ctx = canvas.getContext("2d");
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  return { ctx, width, height };
}

function axes(ctx, width, height, pad) {
  ctx.strokeStyle = GRID;
  ctx.lineWidth = 1;
  ctx.fillStyle = MUTED;
  ctx.font = "11px system-ui, sans-serif";
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  for (let i = 0; i <= 4; i++) {
    const y = pad.top + ((height - pad.top - pad.bottom) * i) / 4;
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(width - pad.right, y);
    ctx.stroke();
  }
}

// Vertical bar chart. points: [{label, value}], valueLabel formats a value.
export function drawBarChart(canvas, points, valueLabel) {
  const { ctx, width, height } = setupCanvas(canvas);
  const pad = { top: 14, right: 12, bottom: 30, left: 46 };
  const values = points.map((p) => p.value);
  const max = Math.max(...values) * 1.08;
  const min = Math.min(0, ...values) * 1.08;
  const plotH = height - pad.top - pad.bottom;
  const plotW = width - pad.left - pad.right;
  const zeroY = pad.top + ((max - 0) / (max - min)) * plotH;
  axes(ctx, width, height, pad);
  ctx.textAlign = "right";
  for (let i = 0; i <= 4; i++) {
    const v = max - ((max - min) * i) / 4;
    const y = pad.top + (plotH * i) / 4;
    ctx.fillText(valueLabel(v), pad.left - 6, y);
  }
  const slot = plotW / points.length;
  const barW = Math.min(46, slot * 0.62);
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  points.forEach((p, i) => {
    const x = pad.left + slot * i + (slot - barW) / 2;
    const y = pad.top + ((max - p.value) / (max - min)) * plotH;
    const barH = zeroY - y;
    ctx.fillStyle = p.value < 0 ? AMBER : TEAL;
    ctx.fillRect(x, Math.min(y, zeroY), barW, Math.abs(barH));
    ctx.fillStyle = INK;
    ctx.fillText(valueLabel(p.value), x + barW / 2, Math.min(y, zeroY) - 16);
    ctx.fillStyle = MUTED;
    ctx.fillText(String(p.label), x + barW / 2, height - pad.bottom + 8);
  });
  ctx.strokeStyle = INK;
  ctx.beginPath();
  ctx.moveTo(pad.left, zeroY);
  ctx.lineTo(width - pad.right, zeroY);
  ctx.stroke();
}

// Line chart with dots. series: [{label, value, color}], valueLabel formats.
export function drawLineChart(canvas, series, valueLabel) {
  const { ctx, width, height } = setupCanvas(canvas);
  const pad = { top: 14, right: 14, bottom: 30, left: 46 };
  const values = series.map((p) => p.value);
  let max = Math.max(...values);
  let min = Math.min(...values);
  const span = max - min || 1;
  max += span * 0.15;
  min -= span * 0.15;
  const plotH = height - pad.top - pad.bottom;
  const plotW = width - pad.left - pad.right;
  axes(ctx, width, height, pad);
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  for (let i = 0; i <= 4; i++) {
    const v = max - ((max - min) * i) / 4;
    const y = pad.top + (plotH * i) / 4;
    ctx.fillText(valueLabel(v), pad.left - 6, y);
  }
  const xAt = (i) => pad.left + (plotW * i) / (series.length - 1 || 1);
  const yAt = (v) => pad.top + ((max - v) / (max - min)) * plotH;
  ctx.strokeStyle = TEAL;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  series.forEach((p, i) => {
    if (i === 0) ctx.moveTo(xAt(i), yAt(p.value));
    else ctx.lineTo(xAt(i), yAt(p.value));
  });
  ctx.stroke();
  ctx.textAlign = "center";
  ctx.textBaseline = "bottom";
  series.forEach((p, i) => {
    ctx.fillStyle = TEAL;
    ctx.beginPath();
    ctx.arc(xAt(i), yAt(p.value), 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.font = "11px system-ui, sans-serif";
    ctx.fillText(valueLabel(p.value), xAt(i), yAt(p.value) - 8);
    ctx.fillStyle = MUTED;
    ctx.textBaseline = "top";
    ctx.fillText(String(p.label), xAt(i), height - pad.bottom + 8);
    ctx.textBaseline = "bottom";
  });
}

// Horizontal bar chart for shares. rows: [{label, value}], valueLabel formats.
export function drawShareBars(canvas, rows, valueLabel) {
  const { ctx, width, height } = setupCanvas(canvas);
  const pad = { top: 8, right: 56, bottom: 8, left: 8 };
  const rowH = (height - pad.top - pad.bottom) / rows.length;
  const max = Math.max(...rows.map((r) => r.value));
  ctx.font = "12px system-ui, sans-serif";
  rows.forEach((r, i) => {
    const y = pad.top + rowH * i + rowH * 0.18;
    const barH = rowH * 0.42;
    const labelW = width * 0.42;
    ctx.fillStyle = INK;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(r.label, pad.left, y + barH / 2);
    const barX = pad.left + labelW;
    const barW = (width - pad.right - barX) * (r.value / max);
    ctx.fillStyle = i % 2 === 0 ? TEAL : LIGHT_TEAL;
    ctx.fillRect(barX, y, Math.max(barW, 2), barH);
    ctx.fillStyle = INK;
    ctx.textAlign = "left";
    ctx.fillText(valueLabel(r.value), barX + Math.max(barW, 2) + 6, y + barH / 2);
  });
}
