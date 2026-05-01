import { QrCode, Github, Sparkles } from "lucide-react";
import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/70 backdrop-blur-xl">
      <div className="container px-4 sm:px-6 flex h-14 sm:h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary to-fuchsia-500 rounded-xl blur-md opacity-50 group-hover:opacity-80 transition-opacity" />
            <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-fuchsia-500 text-white shadow-lg">
              <QrCode className="w-5 h-5" strokeWidth={2.5} />
            </div>
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-display font-extrabold text-base tracking-tight">QR Kadombini</span>
            <span className="text-[10px] font-medium text-muted-foreground -mt-0.5">designer qr codes · free</span>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-1">
          {[
            { href: "#generator", label: "Generator" },
            { href: "#templates", label: "Templates" },
            { href: "#features", label: "Features" },
          ].map((l) => (
            <Link key={l.href} href={l.href} className="px-3.5 h-9 inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-accent/50">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-lg border border-border bg-background/60 hover:bg-accent/40 transition-colors"
            aria-label="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>
          <div className="hidden sm:inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-gradient-to-r from-primary/10 to-fuchsia-500/10 border border-primary/20 text-primary text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" /> 100% Free
          </div>
        </div>
      </div>
    </header>
  );
}
