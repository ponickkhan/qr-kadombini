import { Hero } from "@/components/hero";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { QrGeneratorClient } from "@/components/qr/qr-generator-client";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <section id="generator" className="container px-4 sm:px-6 pb-16 md:pb-24">
          <div className="mb-6 sm:mb-8">
            <div className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-primary mb-2">QR Studio</div>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight">Design your QR code</h2>
            <p className="text-muted-foreground mt-1.5 text-sm md:text-base max-w-2xl">Configure content, style and choose a template — all updates happen in real time.</p>
          </div>
          <div id="templates" />
          <QrGeneratorClient />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
