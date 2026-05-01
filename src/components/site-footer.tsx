import { QrCode, Heart } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border/40 bg-background/40 backdrop-blur-xl">
      <div className="container py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-fuchsia-500 text-white">
              <QrCode className="w-4 h-4" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-display font-bold text-sm">QR Kadombini</span>
              <span className="text-[11px] text-muted-foreground" suppressHydrationWarning>
                © {new Date().getFullYear()} · Free for personal & commercial use
              </span>
            </div>
          </div>
          <div className="text-xs text-muted-foreground flex items-center gap-1.5">
            Built with <Heart className="w-3 h-3 fill-rose-500 text-rose-500" /> using Next.js, Tailwind & shadcn/ui
          </div>
        </div>
      </div>
    </footer>
  );
}
