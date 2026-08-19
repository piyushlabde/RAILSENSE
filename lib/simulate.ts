export type AssetId = "TRK-014" | "TRK-027" | "TRK-041" | "TRK-058" | "TRK-063";

export const ASSETS: { id: AssetId; label: string; km: number }[] = [
  { id: "TRK-014", label: "Bridge Section 14", km: 128 },
  { id: "TRK-027", label: "Junction 27", km: 241 },
  { id: "TRK-041", label: "Grade Crossing 41", km: 356 },
  { id: "TRK-058", label: "Tunnel Segment 58", km: 489 },
  { id: "TRK-063", label: "Rail Joint 63", km: 512 },
];

export type Reading = {
  t: number;
  vibration: number;
  temperature: number;
};

export type RiskLevel = "normal" | "warning" | "critical";

export type AssetState = {
  id: AssetId;
  label: string;
  km: number;
  history: Reading[];
  risk: RiskLevel;
  riskScore: number;
  anomalyUntil: number;
};

const PART_BY_ASSET: Record<AssetId, string> = {
  "TRK-014": "Bearing Assembly B-22",
  "TRK-027": "Switch Motor SM-9",
  "TRK-041": "Signal Relay R-4",
  "TRK-058": "Ventilation Fan VF-3",
  "TRK-063": "Rail Fastener Kit K-17",
};

const DEPOT_BY_ASSET: Record<AssetId, string> = {
  "TRK-014": "Depot North-2",
  "TRK-027": "Depot Central",
  "TRK-041": "Depot Central",
  "TRK-058": "Depot South-4",
  "TRK-063": "Depot South-4",
};

export function partFor(id: AssetId) {
  return PART_BY_ASSET[id];
}
export function depotFor(id: AssetId) {
  return DEPOT_BY_ASSET[id];
}

function riskFromScore(score: number): RiskLevel {
  if (score > 72) return "critical";
  if (score > 40) return "warning";
  return "normal";
}

export function initAssetStates(points = 24): AssetState[] {
  const now = Date.now();
  return ASSETS.map((a, idx) => {
    const history: Reading[] = [];
    for (let i = points; i > 0; i--) {
      history.push({
        t: now - i * 2000,
        vibration: 1.8 + Math.random() * 0.6 + Math.sin(idx + i / 4) * 0.2,
        temperature: 34 + Math.random() * 3 + Math.sin(idx + i / 6) * 1.5,
      });
    }
    return {
      id: a.id,
      label: a.label,
      km: a.km,
      history,
      risk: "normal",
      riskScore: 8 + Math.random() * 10,
      anomalyUntil: 0,
    };
  });
}

// Advances one simulated tick for all assets. Occasionally injects a drift
// toward anomaly on a random asset so the console has something to react to.
export function tickAssetStates(states: AssetState[]): AssetState[] {
  const now = Date.now();
  return states.map((s) => {
    let anomalyUntil = s.anomalyUntil;
    if (anomalyUntil < now && Math.random() < 0.015) {
      anomalyUntil = now + (10000 + Math.random() * 14000);
    }
    const inAnomaly = anomalyUntil > now;

    const baseVib = 1.9 + Math.sin(now / 4000 + s.km) * 0.25;
    const baseTemp = 35 + Math.sin(now / 6000 + s.km) * 1.8;

    const vibration = inAnomaly
      ? baseVib + 2.4 + Math.random() * 1.6
      : baseVib + (Math.random() - 0.5) * 0.4;
    const temperature = inAnomaly
      ? baseTemp + 14 + Math.random() * 6
      : baseTemp + (Math.random() - 0.5) * 1.2;

    const reading: Reading = { t: now, vibration, temperature };
    const history = [...s.history.slice(-29), reading];

    const targetScore = inAnomaly ? 78 + Math.random() * 18 : 6 + Math.random() * 14;
    const riskScore = s.riskScore + (targetScore - s.riskScore) * 0.25;
    const risk = riskFromScore(riskScore);

    return { ...s, history, riskScore, risk, anomalyUntil };
  });
}
