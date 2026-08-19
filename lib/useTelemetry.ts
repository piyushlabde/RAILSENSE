"use client";

import { useEffect, useRef, useState } from "react";
import { AssetState, initAssetStates, tickAssetStates } from "./simulate";

export function useTelemetry(intervalMs = 1400) {
  const [assets, setAssets] = useState<AssetState[]>(() => initAssetStates());
  const raf = useRef<number | null>(null);

  useEffect(() => {
    const id = setInterval(() => {
      setAssets((prev) => tickAssetStates(prev));
    }, intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);

  return assets;
}
