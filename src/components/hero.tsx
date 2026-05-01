import { ArrowRight, Sparkles, Zap, Palette, Download } from "lucide-react";

const features = [
  { icon: Zap, label: "Instant", sub: "Live preview", delay: "300ms" },
  { icon: Palette, label: "Custom", sub: "Colors & dots", delay: "370ms" },
  { icon: Download, label: "HD Export", sub: "PNG · SVG", delay: "440ms" },
  { icon: Sparkles, label: "Free", sub: "Forever", delay: "510ms" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-10 pb-10 sm:pt-16 sm:pb-12 md:pt-24 md:pb-16">
      <div className="absolute inset-0 grid-pattern opacity-50" />
      <div className="container relative px-4 sm:px-6">
        <div
          className="flex flex-col items-center text-center max-w-3xl mx-auto
            animate-in fade-in slide-in-from-bottom-6 duration-700 [animation-fill-mode:both]"
        >
          <a
            href="#templates"
            className="group inline-flex items-center gap-2 h-8 px-3.5 rounded-full border border-border bg-background/70 backdrop-blur-md text-xs font-semibold text-muted-foreground hover:text-foreground hover:border-primary/30 transition-all mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            26 designer templates available
            <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
          </a>

          <h1 className="font-display font-extrabold text-3xl sm:text-4xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight">
            Beautiful QR codes
            <br />
            with <span className="gradient-text">designer frames</span>
          </h1>
          <p className="mt-4 sm:mt-5 text-sm sm:text-base md:text-lg text-muted-foreground max-w-xl">
            Generate fully customizable QR codes with stunning premade templates. Choose colors, dot
            styles, add a logo, and download in HD — completely free, no signup required.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#generator"
              className="inline-flex items-center gap-2 h-12 px-6 rounded-xl bg-gradient-to-r from-primary via-fuchsia-500 to-pink-500 text-white font-semibold shadow-[0_10px_30px_-8px_hsl(var(--primary)/0.55)] hover:shadow-[0_14px_40px_-8px_hsl(var(--primary)/0.7)] hover:brightness-110 transition-all"
            >
              <Sparkles className="w-4 h-4" /> Start Generating
            </a>
            <a
              href="#templates"
              className="inline-flex items-center gap-2 h-12 px-6 rounded-xl border border-border bg-background/70 backdrop-blur-md font-semibold hover:bg-accent/50 transition-colors"
            >
              Browse Templates
            </a>
          </div>

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-xl">
            {features.map((f) => (
              <div
                key={f.label}
                className="flex flex-col items-center gap-1 p-3 rounded-xl bg-background/60 backdrop-blur-md border border-border/60
                  animate-in fade-in slide-in-from-bottom-4 duration-500 [animation-fill-mode:both]"
                style={{ animationDelay: f.delay }}
              >
                <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary">
                  <f.icon className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold mt-1">{f.label}</span>
                <span className="text-[10px] text-muted-foreground">{f.sub}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
