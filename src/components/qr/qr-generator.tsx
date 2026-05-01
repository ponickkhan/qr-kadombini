"use client";
import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Download, Sparkles, Palette, LayoutTemplate, Settings2, Check, Copy, Loader2, ChevronRight,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input, Textarea } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";

import { cn } from "@/lib/utils";
import { QR_TYPES, getQrType, type QrTypeDef } from "@/lib/qr-types";
import { TEMPLATES, TEMPLATE_CATEGORIES, getTemplate, type Template } from "@/lib/templates";
import { defaultStyle, renderQrToDataUrl, type QrStyle } from "@/lib/qr-render";
import { composeTemplate, placeholderQrDataUrl } from "@/lib/template-render";

const DOT_TYPES: { id: QrStyle["dotsType"]; label: string }[] = [
  { id: "square", label: "Square" },
  { id: "rounded", label: "Rounded" },
  { id: "dots", label: "Dots" },
  { id: "classy", label: "Classy" },
  { id: "classy-rounded", label: "Classy R" },
  { id: "extra-rounded", label: "Extra R" },
];

const EYE_FRAME_TYPES: { id: QrStyle["cornersSquareType"]; label: string }[] = [
  { id: "square", label: "Square" },
  { id: "extra-rounded", label: "Rounded" },
  { id: "dot", label: "Dot" },
];

const EYE_BALL_TYPES: { id: QrStyle["cornersDotType"]; label: string }[] = [
  { id: "square", label: "Square" },
  { id: "dot", label: "Dot" },
];

const COLOR_PRESETS = [
  ["#0f172a", "#ffffff"], ["#6C5CE7", "#ffffff"], ["#dc2626", "#fff7ed"],
  ["#059669", "#ecfdf5"], ["#0ea5e9", "#f0f9ff"], ["#db2777", "#fdf2f8"],
  ["#7c3aed", "#f5f3ff"], ["#f59e0b", "#fffbeb"], ["#1e293b", "#fef3c7"],
];

export function QrGenerator() {
  /* ============ STATE ============ */
  const [activeTypeId, setActiveTypeId] = React.useState<string>("url");
  const [fieldValues, setFieldValues] = React.useState<Record<string, Record<string, string>>>(() => {
    const init: Record<string, Record<string, string>> = {};
    QR_TYPES.forEach((t) => {
      init[t.id] = { ...(t.defaults || {}) };
    });
    return init;
  });
  const [style, setStyle] = React.useState<QrStyle>(defaultStyle);
  const [templateId, setTemplateId] = React.useState<string>("modern-card");
  const [label, setLabel] = React.useState<string>("SCAN ME");
  const [primaryColor, setPrimaryColor] = React.useState<string>("#6C5CE7");
  const [secondaryColor, setSecondaryColor] = React.useState<string>("#fbbf24");
  const [templateCategory, setTemplateCategory] = React.useState<string>("All");
  const [qrDataUrl, setQrDataUrl] = React.useState<string>("");
  const [composedSvg, setComposedSvg] = React.useState<string>("");
  const [downloading, setDownloading] = React.useState(false);

  const activeType = getQrType(activeTypeId);
  const activeTemplate = getTemplate(templateId);

  /* ============ DATA ENCODING ============ */
  const encoded = React.useMemo(() => {
    return activeType.encode(fieldValues[activeTypeId] || {});
  }, [activeType, activeTypeId, fieldValues]);

  React.useEffect(() => {
    setStyle((s) => ({ ...s, data: encoded || " " }));
  }, [encoded]);

  /* ============ QR RENDER (debounced) ============ */
  React.useEffect(() => {
    let cancelled = false;
    const t = setTimeout(async () => {
      try {
        const url = await renderQrToDataUrl(style, 1000);
        if (!cancelled) setQrDataUrl(url);
      } catch (e) {
        console.error(e);
      }
    }, 180);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [style]);

  /* ============ COMPOSE WITH TEMPLATE ============ */
  React.useEffect(() => {
    if (!qrDataUrl) return;
    setComposedSvg(composeTemplate(activeTemplate, qrDataUrl, { label, primary: primaryColor, secondary: secondaryColor }));
  }, [qrDataUrl, activeTemplate, label, primaryColor, secondaryColor]);

  /* ============ HANDLERS ============ */
  const updateField = (id: string, value: string) => {
    setFieldValues((prev) => ({
      ...prev,
      [activeTypeId]: { ...(prev[activeTypeId] || {}), [id]: value },
    }));
  };

  const downloadPng = async () => {
    if (!composedSvg) return;
    setDownloading(true);
    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(composedSvg, "image/svg+xml");
      const svgEl = doc.querySelector("svg");
      const w = parseFloat(svgEl?.getAttribute("width") || "600");
      const h = parseFloat(svgEl?.getAttribute("height") || "720");
      const scale = 3;

      const blob = new Blob([composedSvg], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.crossOrigin = "anonymous";
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = (e) => reject(e);
        img.src = url;
      });

      const canvas = document.createElement("canvas");
      canvas.width = w * scale;
      canvas.height = h * scale;
      const ctx = canvas.getContext("2d")!;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);

      const link = document.createElement("a");
      link.download = `qr-${activeTemplate.id}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
      toast.success("PNG downloaded");
    } catch (e) {
      console.error(e);
      toast.error("Download failed");
    } finally {
      setDownloading(false);
    }
  };

  const downloadSvg = () => {
    if (!composedSvg) return;
    const blob = new Blob([composedSvg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.download = `qr-${activeTemplate.id}.svg`;
    link.href = url;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast.success("SVG downloaded");
  };

  const copyData = () => {
    navigator.clipboard.writeText(encoded).then(() => toast.success("Copied to clipboard"));
  };

  /* ============ RENDER ============ */
  return (
    <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_440px] gap-4 sm:gap-6">
      {/* LEFT: Configuration */}
      <div className="space-y-4 sm:space-y-6 min-w-0 order-2 xl:order-1">
        <TypeSelector activeId={activeTypeId} onChange={setActiveTypeId} />
        <ContentCard type={activeType} values={fieldValues[activeTypeId] || {}} onChange={updateField} />
        <DesignCard
          style={style}
          setStyle={setStyle}
          label={label}
          setLabel={setLabel}
          primary={primaryColor}
          setPrimary={setPrimaryColor}
          secondary={secondaryColor}
          setSecondary={setSecondaryColor}
        />
        <TemplateGallery
          activeId={templateId}
          onSelect={setTemplateId}
          category={templateCategory}
          setCategory={setTemplateCategory}
        />
      </div>

      {/* RIGHT: Preview (sticky on xl, top on mobile) */}
      <div className="order-1 xl:order-2 xl:sticky xl:top-6 self-start">
        <PreviewPanel
          composedSvg={composedSvg}
          template={activeTemplate}
          downloading={downloading}
          onDownloadPng={downloadPng}
          onDownloadSvg={downloadSvg}
          onCopy={copyData}
          encoded={encoded}
        />
      </div>
    </div>
  );
}

/* ============================================================
   SUB-COMPONENTS
   ============================================================ */

function TypeSelector({ activeId, onChange }: { activeId: string; onChange: (id: string) => void }) {
  return (
    <Card className="p-4 sm:p-5">
      <div className="flex items-center gap-2 mb-3 sm:mb-4">
        <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-primary/10 text-primary shrink-0">
          <Sparkles className="w-4 h-4" />
        </div>
        <div className="min-w-0">
          <h3 className="font-semibold font-display text-sm">Choose QR Type</h3>
          <p className="text-xs text-muted-foreground">Select what kind of QR code to generate</p>
        </div>
      </div>
      <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-7 gap-1.5 sm:gap-2">
        {QR_TYPES.map((t) => {
          const Icon = t.icon;
          const isActive = activeId === t.id;
          return (
            <button
              key={t.id}
              onClick={() => onChange(t.id)}
              className={cn(
                "group relative flex flex-col items-center justify-center gap-1 p-2 sm:p-3 rounded-xl border transition-all min-h-[68px]",
                "hover:border-primary/40 hover:bg-accent/40",
                isActive
                  ? "border-primary/50 bg-primary/5 shadow-[0_4px_16px_-6px_hsl(var(--primary)/0.4)]"
                  : "border-border/60 bg-background/40"
              )}
            >
              <div
                className={cn(
                  "flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-lg transition-all",
                  isActive ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground group-hover:bg-accent"
                )}
              >
                <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </div>
              <span className={cn("text-[10px] sm:text-[11px] font-semibold leading-none truncate max-w-full", isActive ? "text-primary" : "text-foreground/70")}>
                {t.label}
              </span>
              {isActive && (
                <motion.div
                  layoutId="activeTypeRing"
                  className="absolute inset-0 rounded-xl ring-2 ring-primary/50 pointer-events-none"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </div>
    </Card>
  );
}

function ContentCard({
  type, values, onChange,
}: {
  type: QrTypeDef;
  values: Record<string, string>;
  onChange: (id: string, v: string) => void;
}) {
  return (
    <Card className="p-4 sm:p-5">
      <div className="flex items-center gap-2 mb-3 sm:mb-4">
        <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-fuchsia-500/10 text-fuchsia-500 shrink-0">
          <ChevronRight className="w-4 h-4" />
        </div>
        <div className="min-w-0">
          <h3 className="font-semibold font-display text-sm">{type.label} content</h3>
          <p className="text-xs text-muted-foreground truncate">{type.description}</p>
        </div>
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={type.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {type.fields.map((f) => (
            <div key={f.id} className={cn("space-y-1.5", f.type === "textarea" && "sm:col-span-2")}>
              <Label htmlFor={`f-${f.id}`}>{f.label}</Label>
              {f.type === "textarea" ? (
                <Textarea
                  id={`f-${f.id}`}
                  placeholder={f.placeholder}
                  value={values[f.id] || ""}
                  onChange={(e) => onChange(f.id, e.target.value)}
                />
              ) : f.type === "select" ? (
                <select
                  id={`f-${f.id}`}
                  value={values[f.id] || ""}
                  onChange={(e) => onChange(f.id, e.target.value)}
                  className="flex h-11 w-full rounded-lg border border-input bg-background/70 px-3.5 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {f.options?.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              ) : (
                <Input
                  id={`f-${f.id}`}
                  type={f.type === "url" ? "url" : f.type === "email" ? "email" : f.type === "tel" ? "tel" : "text"}
                  placeholder={f.placeholder}
                  value={values[f.id] || ""}
                  onChange={(e) => onChange(f.id, e.target.value)}
                />
              )}
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </Card>
  );
}

function DesignCard({
  style, setStyle, label, setLabel, primary, setPrimary, secondary, setSecondary,
}: {
  style: QrStyle;
  setStyle: React.Dispatch<React.SetStateAction<QrStyle>>;
  label: string; setLabel: (v: string) => void;
  primary: string; setPrimary: (v: string) => void;
  secondary: string; setSecondary: (v: string) => void;
}) {
  return (
    <Card className="p-4 sm:p-5">
      <div className="flex items-center gap-2 mb-3 sm:mb-4">
        <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-emerald-500/10 text-emerald-500 shrink-0">
          <Palette className="w-4 h-4" />
        </div>
        <div className="min-w-0">
          <h3 className="font-semibold font-display text-sm">Design & Colors</h3>
          <p className="text-xs text-muted-foreground truncate">Customize QR style, colors and frame text</p>
        </div>
      </div>

      <Tabs defaultValue="qr" className="w-full">
        <TabsList className="w-full grid grid-cols-3">
          <TabsTrigger value="qr">QR Style</TabsTrigger>
          <TabsTrigger value="colors">Colors</TabsTrigger>
          <TabsTrigger value="frame">Frame</TabsTrigger>
        </TabsList>

        <TabsContent value="qr" className="space-y-5">
          <div>
            <Label className="mb-2 block">Dot Style</Label>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {DOT_TYPES.map((d) => (
                <button
                  key={d.id}
                  onClick={() => setStyle((s) => ({ ...s, dotsType: d.id }))}
                  className={cn(
                    "h-12 rounded-lg border text-xs font-semibold transition-all",
                    style.dotsType === d.id
                      ? "border-primary bg-primary/5 text-primary"
                      : "border-border bg-background/50 hover:bg-accent/40"
                  )}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="mb-2 block">Eye Frame</Label>
              <div className="grid grid-cols-3 gap-2">
                {EYE_FRAME_TYPES.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => setStyle((s) => ({ ...s, cornersSquareType: d.id }))}
                    className={cn(
                      "h-10 rounded-lg border text-xs font-semibold",
                      style.cornersSquareType === d.id
                        ? "border-primary bg-primary/5 text-primary"
                        : "border-border bg-background/50 hover:bg-accent/40"
                    )}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <Label className="mb-2 block">Eye Ball</Label>
              <div className="grid grid-cols-2 gap-2">
                {EYE_BALL_TYPES.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => setStyle((s) => ({ ...s, cornersDotType: d.id }))}
                    className={cn(
                      "h-10 rounded-lg border text-xs font-semibold",
                      style.cornersDotType === d.id
                        ? "border-primary bg-primary/5 text-primary"
                        : "border-border bg-background/50 hover:bg-accent/40"
                    )}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="colors" className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <ColorField label="QR Color" value={style.qrColor} onChange={(v) => setStyle((s) => ({ ...s, qrColor: v }))} />
            <ColorField label="Background" value={style.bgColor} onChange={(v) => setStyle((s) => ({ ...s, bgColor: v }))} />
          </div>
          <div>
            <Label className="mb-2 block">Color Presets</Label>
            <div className="grid grid-cols-9 gap-2">
              {COLOR_PRESETS.map(([fg, bg], i) => (
                <button
                  key={i}
                  onClick={() => setStyle((s) => ({ ...s, qrColor: fg, bgColor: bg }))}
                  className="aspect-square rounded-lg border border-border overflow-hidden hover:scale-110 transition-transform"
                  style={{ background: bg }}
                  aria-label={`Preset ${i + 1}`}
                >
                  <div className="w-full h-full grid grid-cols-2 grid-rows-2 gap-px p-1">
                    <div style={{ background: fg }} className="rounded-sm" />
                    <div style={{ background: fg }} className="rounded-sm" />
                    <div style={{ background: fg }} className="rounded-sm" />
                    <div className="rounded-sm" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="frame" className="space-y-5">
          <div>
            <Label className="mb-2 block">Call-to-Action Text</Label>
            <Input value={label} onChange={(e) => setLabel(e.target.value)} placeholder="SCAN ME" maxLength={30} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <ColorField label="Frame Primary" value={primary} onChange={setPrimary} />
            <ColorField label="Frame Accent" value={secondary} onChange={setSecondary} />
          </div>
        </TabsContent>
      </Tabs>
    </Card>
  );
}

function ColorField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <Label className="mb-2 block">{label}</Label>
      <div className="flex items-center gap-2 h-11 px-2 rounded-lg border border-input bg-background/70">
        <label className="relative w-7 h-7 rounded-md overflow-hidden border border-border cursor-pointer">
          <input type="color" value={value} onChange={(e) => onChange(e.target.value)} className="absolute inset-0 opacity-0 cursor-pointer w-full h-full" />
          <span className="block w-full h-full" style={{ background: value }} />
        </label>
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 bg-transparent outline-none text-sm font-mono uppercase"
        />
      </div>
    </div>
  );
}

function TemplateGallery({
  activeId, onSelect, category, setCategory,
}: {
  activeId: string; onSelect: (id: string) => void;
  category: string; setCategory: (c: string) => void;
}) {
  const filtered = React.useMemo(
    () => (category === "All" ? TEMPLATES : TEMPLATES.filter((t) => t.category === category)),
    [category]
  );
  // Use a placeholder QR for thumbnails (instant render, no async work)
  const thumbQr = React.useMemo(() => placeholderQrDataUrl(200, "#0f172a"), []);

  return (
    <Card className="p-4 sm:p-5">
      <div className="flex items-center gap-2 mb-3 sm:mb-4">
        <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-amber-500/10 text-amber-500 shrink-0">
          <LayoutTemplate className="w-4 h-4" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold font-display text-sm flex items-center gap-2">
            Pre-made Templates <Badge variant="gradient" className="text-[10px] py-0">{TEMPLATES.length}</Badge>
          </h3>
          <p className="text-xs text-muted-foreground truncate">Designer frames — click to apply</p>
        </div>
      </div>

      <ScrollArea className="w-full mb-4">
        <div className="flex gap-2 pb-2">
          {TEMPLATE_CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={cn(
                "px-3.5 h-8 rounded-full text-xs font-semibold whitespace-nowrap border transition-all",
                category === c
                  ? "bg-foreground text-background border-foreground"
                  : "bg-background/60 text-muted-foreground border-border hover:bg-accent/40"
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </ScrollArea>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3">
        {filtered.map((t) => (
          <TemplateThumb key={t.id} template={t} thumbQr={thumbQr} active={activeId === t.id} onClick={() => onSelect(t.id)} />
        ))}
      </div>
    </Card>
  );
}

function TemplateThumb({
  template, thumbQr, active, onClick,
}: {
  template: Template; thumbQr: string; active: boolean; onClick: () => void;
}) {
  const svg = React.useMemo(() => {
    const raw = template.render({ label: "SCAN ME", primary: "#6C5CE7", secondary: "#fbbf24" });
    return raw.replace("{{QR}}", thumbQr);
  }, [template, thumbQr]);

  return (
    <button
      onClick={onClick}
      className={cn(
        "group relative rounded-xl border-2 overflow-hidden transition-all bg-background",
        "hover:shadow-lg hover:-translate-y-0.5",
        active ? "border-primary shadow-[0_8px_24px_-8px_hsl(var(--primary)/0.5)]" : "border-border/60"
      )}
      style={{ background: template.thumbBg }}
    >
      <div className="aspect-[3/4] flex items-center justify-center p-3 overflow-hidden">
        <div className="w-full h-full flex items-center justify-center" dangerouslySetInnerHTML={{ __html: svg }} />
      </div>
      <div className="absolute bottom-0 left-0 right-0 px-2.5 py-2 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
        <div className="flex items-center justify-between gap-1">
          <span className="text-[11px] font-semibold text-white truncate">{template.name}</span>
          {template.premium && <Badge variant="gradient" className="text-[9px] py-0 px-1.5">PRO</Badge>}
        </div>
      </div>
      {active && (
        <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg">
          <Check className="w-3.5 h-3.5" strokeWidth={3} />
        </div>
      )}
    </button>
  );
}

function PreviewPanel({
  composedSvg, template, downloading, onDownloadPng, onDownloadSvg, onCopy, encoded,
}: {
  composedSvg: string;
  template: Template;
  downloading: boolean;
  onDownloadPng: () => void;
  onDownloadSvg: () => void;
  onCopy: () => void;
  encoded: string;
}) {
  return (
    <Card className="p-4 sm:p-6 shadow-glow">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-primary/10 text-primary shrink-0">
            <Settings2 className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h3 className="font-semibold font-display text-sm">Live Preview</h3>
            <p className="text-xs text-muted-foreground truncate">{template.name}</p>
          </div>
        </div>
        <Badge variant="outline" className="text-[10px] shrink-0">{template.category}</Badge>
      </div>

      <div className="rounded-xl bg-gradient-to-br from-muted/40 to-accent/30 p-4 sm:p-6 flex items-center justify-center min-h-[320px] sm:min-h-[420px] border border-border/40">
        {composedSvg ? (
          <motion.div
            key={template.id + composedSvg.length}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25 }}
            className="w-full max-w-[260px] sm:max-w-[300px] [&>svg]:w-full [&>svg]:h-auto drop-shadow-2xl"
            dangerouslySetInnerHTML={{ __html: composedSvg }}
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-muted-foreground gap-2">
            <Loader2 className="w-6 h-6 animate-spin" />
            <span className="text-xs">Generating…</span>
          </div>
        )}
      </div>

      <Separator className="my-5" />

      <div className="space-y-2">
        <Button onClick={onDownloadPng} disabled={downloading || !composedSvg} variant="gradient" className="w-full" size="lg">
          {downloading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
          Download PNG (HD)
        </Button>
        <Button onClick={onDownloadSvg} disabled={!composedSvg} variant="outline" className="w-full" size="lg">
          <Download className="w-4 h-4" /> Download SVG (Vector)
        </Button>
      </div>

      <div className="mt-4 p-3 rounded-lg bg-muted/40 border border-border/50">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Encoded data</span>
          <button onClick={onCopy} className="text-muted-foreground hover:text-foreground transition-colors">
            <Copy className="w-3.5 h-3.5" />
          </button>
        </div>
        <code className="text-[11px] font-mono text-foreground/80 break-all line-clamp-3 block">{encoded}</code>
      </div>
    </Card>
  );
}
