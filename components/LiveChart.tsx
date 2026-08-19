"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { AssetState } from "@/lib/simulate";
import { useI18n } from "@/lib/i18n";

export default function LiveChart({ asset }: { asset: AssetState }) {
  const { t } = useI18n();
  const data = asset.history.map((h, i) => ({
    i,
    vibration: Number(h.vibration.toFixed(2)),
    temperature: Number(h.temperature.toFixed(1)),
  }));

  return (
    <div className="grid sm:grid-cols-2 gap-4">
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-mono uppercase tracking-wide text-faint">{t.dashboard.vibration}</span>
          <span className="font-mono text-sm text-cyan">{data[data.length - 1]?.vibration} mm/s</span>
        </div>
        <ResponsiveContainer width="100%" height={120}>
          <AreaChart data={data} margin={{ top: 4, right: 4, left: -28, bottom: 0 }}>
            <defs>
              <linearGradient id="vibFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3ED6C4" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#3ED6C4" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#2A333B" strokeDasharray="2 6" vertical={false} />
            <XAxis dataKey="i" hide />
            <YAxis stroke="#5B6670" fontSize={10} width={28} />
            <Tooltip
              contentStyle={{ background: "#161B20", border: "1px solid #2A333B", borderRadius: 6, fontSize: 12 }}
              labelStyle={{ display: "none" }}
            />
            <Area type="monotone" dataKey="vibration" stroke="#3ED6C4" strokeWidth={2} fill="url(#vibFill)" isAnimationActive={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-mono uppercase tracking-wide text-faint">{t.dashboard.temperature}</span>
          <span className="font-mono text-sm text-amber">{data[data.length - 1]?.temperature} °C</span>
        </div>
        <ResponsiveContainer width="100%" height={120}>
          <AreaChart data={data} margin={{ top: 4, right: 4, left: -28, bottom: 0 }}>
            <defs>
              <linearGradient id="tempFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FF7A1A" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#FF7A1A" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#2A333B" strokeDasharray="2 6" vertical={false} />
            <XAxis dataKey="i" hide />
            <YAxis stroke="#5B6670" fontSize={10} width={28} />
            <Tooltip
              contentStyle={{ background: "#161B20", border: "1px solid #2A333B", borderRadius: 6, fontSize: 12 }}
              labelStyle={{ display: "none" }}
            />
            <Area type="monotone" dataKey="temperature" stroke="#FF7A1A" strokeWidth={2} fill="url(#tempFill)" isAnimationActive={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
