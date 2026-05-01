"use client";
import dynamic from "next/dynamic";
import { Loader2 } from "lucide-react";

export const QrGeneratorClient = dynamic(
  () => import("./qr-generator").then((m) => m.QrGenerator),
  {
    ssr: false,
    loading: () => (
      <div className="flex items-center justify-center min-h-[600px] rounded-2xl border border-border/40 bg-card/40">
        <div className="flex flex-col items-center gap-3 text-muted-foreground">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
          <span className="text-sm font-medium">Loading QR Studio…</span>
        </div>
      </div>
    ),
  }
);
