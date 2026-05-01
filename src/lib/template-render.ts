import { TEMPLATES, type Template } from "./templates";

export function composeTemplate(template: Template, qrPngDataUrl: string, opts: { label?: string; primary?: string; secondary?: string }) {
  const svg = template.render(opts);
  return svg.replace("{{QR}}", qrPngDataUrl);
}

/** Build a tiny placeholder QR-like image used for template thumbnails (no real data). */
export function placeholderQrDataUrl(size = 200, color = "#0f172a"): string {
  const c = Math.floor(size / 9);
  // Three finder patterns and some random middle squares
  const cells: [number, number][] = [];
  // outer finder ring corners
  const ring = (ox: number, oy: number) => {
    for (let i = 0; i < 7; i++) {
      cells.push([ox + i, oy], [ox + i, oy + 6], [ox, oy + i], [ox + 6, oy + i]);
    }
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) cells.push([ox + 2 + i, oy + 2 + j]);
  };
  ring(0, 0); ring(0, 6); // wrong but visually QR-ish
  // pseudo random middle pattern (deterministic)
  for (let y = 0; y < 9; y++)
    for (let x = 0; x < 9; x++)
      if ((x * 7 + y * 13) % 5 === 0) cells.push([x, y]);
  const rects = cells.map(([x, y]) => `<rect x="${x * c}" y="${y * c}" width="${c}" height="${c}" fill="${color}"/>`).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><rect width="${size}" height="${size}" fill="#fff"/>${rects}</svg>`;
  if (typeof window === "undefined") {
    return "data:image/svg+xml;base64," + Buffer.from(svg).toString("base64");
  }
  return "data:image/svg+xml;base64," + btoa(svg);
}

export { TEMPLATES };
