"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LiveChart from "@/components/LiveChart";
import AssetList from "@/components/AssetList";
import { AlertPanel, DispatchPanel } from "@/components/AlertAndDispatch";
import { useTelemetry } from "@/lib/useTelemetry";
import { useI18n } from "@/lib/i18n";
import { ArrowLeft } from "lucide-react";

export default function DashboardPage() {
  const assets = useTelemetry();
  const [selected, setSelected] = useState<string>(assets[0]?.id ?? "");
  const { t } = useI18n();

  const activeAsset = assets.find((a) => a.id === selected) ?? assets[0];
  const criticalAsset = [...assets].sort((a, b) => b.riskScore - a.riskScore)[0];

  return (
    <main className="min-h-screen bg-void bg-grid">
      <Navbar />
      <div className="mx-auto max-w-7xl px-6 lg:px-10 pt-28 pb-20">
        <Link href="/" className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-ink transition-colors mb-6 focus-ring rounded-sm">
          <ArrowLeft size={13} />
          Back
        </Link>

        <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-amber">{t.dashboard.eyebrow}</div>
            <h1 className="mt-2 font-display font-semibold text-3xl sm:text-4xl">{t.dashboard.title}</h1>
            <p className="mt-2 text-sm text-muted max-w-lg">{t.dashboard.sub}</p>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-steel bg-surface px-3 py-1.5 text-xs font-mono text-cyan">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan animate-blink" />
            LIVE
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-3">
            <div className="text-[11px] font-mono uppercase tracking-wide text-faint mb-3">{t.dashboard.assetMap}</div>
            <AssetList assets={assets} selected={selected} onSelect={setSelected} />
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-lg border border-steel bg-surface p-5">
              <div className="flex items-center justify-between mb-1">
                <div className="text-[11px] font-mono uppercase tracking-wide text-faint">{t.dashboard.liveFeed}</div>
                <div className="font-mono text-xs text-muted">{activeAsset?.id} · {activeAsset?.label}</div>
              </div>
              {activeAsset && <LiveChart asset={activeAsset} />}
            </div>
          </div>

          <div className="lg:col-span-3 space-y-6">
            <AlertPanel assets={assets} />
            <DispatchPanel asset={criticalAsset} />
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
