import QRCodeStyling, { type Options as QrOptions } from "qr-code-styling";

export interface QrStyle {
  data: string;
  qrColor: string;
  bgColor: string;
  dotsType:
    | "square" | "rounded" | "dots" | "classy" | "classy-rounded" | "extra-rounded";
  cornersSquareType: "square" | "extra-rounded" | "dot";
  cornersDotType: "square" | "dot";
  logo?: string;
  logoSize?: number;
}

export const defaultStyle: QrStyle = {
  data: "https://qr-kadombini.app",
  qrColor: "#0f172a",
  bgColor: "#ffffff",
  dotsType: "rounded",
  cornersSquareType: "extra-rounded",
  cornersDotType: "dot",
};

export function buildQrOptions(style: QrStyle, size = 1000): QrOptions {
  return {
    width: size,
    height: size,
    type: "svg",
    data: style.data || " ",
    margin: 0,
    qrOptions: { errorCorrectionLevel: "H" },
    backgroundOptions: { color: style.bgColor },
    dotsOptions: { color: style.qrColor, type: style.dotsType },
    cornersSquareOptions: { color: style.qrColor, type: style.cornersSquareType },
    cornersDotOptions: { color: style.qrColor, type: style.cornersDotType },
    image: style.logo,
    imageOptions: {
      crossOrigin: "anonymous",
      margin: 6,
      imageSize: style.logoSize ?? 0.25,
      hideBackgroundDots: true,
    },
  };
}

/** Render QR to a PNG data URL (transparent-friendly). */
export async function renderQrToDataUrl(style: QrStyle, size = 1000): Promise<string> {
  const qr = new QRCodeStyling(buildQrOptions(style, size));
  const blob = await qr.getRawData("png");
  if (!blob) throw new Error("Failed to render QR");
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(String(reader.result));
    reader.onerror = reject;
    reader.readAsDataURL(blob as Blob);
  });
}

/** Render QR to inline SVG string (used inside templates). */
export async function renderQrToSvgString(style: QrStyle, size = 1000): Promise<string> {
  const qr = new QRCodeStyling({ ...buildQrOptions(style, size), type: "svg" });
  const blob = await qr.getRawData("svg");
  if (!blob) throw new Error("Failed to render QR svg");
  return await (blob as Blob).text();
}
