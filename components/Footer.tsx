"use client";

import { useI18n } from "@/lib/i18n";

export default function Footer() {
  const { t } = useI18n();
  return (
    <footer className="border-t border-steel bg-void">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-12 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <div>
          <div className="font-display font-semibold tracking-tight text-sm">
            RAILSENSE<span className="text-amber">.AI</span>
          </div>
          <p className="mt-2 text-sm text-muted max-w-sm">{t.footer.line1}</p>
        </div>
        <p className="text-xs font-mono text-faint">{t.footer.line2}</p>
      </div>
    </footer>
  );
}
