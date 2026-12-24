"use client";

import React from "react";
import { Check, Sparkles, X } from "lucide-react";
import { PricingSection } from "@/components/PricingSection";
import { FaqSection } from "@/components/FaqSection";
import { useLanguage } from "@/components/LanguageProvider";

const COMPARE_ROWS = [
  { labelAr: "تجديد يدوي كل 4 أيام", labelEn: "Manual 4-day renewal", vals: [true, false, false, false] },
  { labelAr: "نظام الموارد المرنة (Resource Pool)", labelEn: "Flexible Resource Pool", vals: [false, true, true, true] },
  { labelAr: "ربط مستودع GitHub", labelEn: "GitHub Auto-Deploy", vals: [false, true, true, true] },
  { labelAr: "دخول SFTP كامل", labelEn: "Full SFTP Access", vals: [false, true, true, true] },
  { labelAr: "قواعد بيانات مُدارة", labelEn: "Managed Databases", vals: [false, true, true, true] },
  { labelAr: "IP مخصص ومنافذ مفتوحة", labelEn: "Static IP & Custom Ports", vals: [false, false, true, true] },
  { labelAr: "إدارة فرق وصلاحيات", labelEn: "Team Roles & Permissions", vals: [false, false, false, true] },
];

export default function PricingPage() {
  const { t, lang } = useLanguage();

  return (
    <div className="relative pt-10">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-32 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-purple-600/15 blur-[130px]" />
        <div className="absolute inset-0 bg-grid opacity-50" />
      </div>

      <div className="mx-auto max-w-3xl px-4 text-center pt-6">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 px-3.5 py-1 text-xs font-semibold text-purple-300">
          <Sparkles className="h-3.5 w-3.5" />
          {t.pricing.badge}
        </span>
        <h1 className="mt-4 text-4xl font-extrabold text-white sm:text-5xl">
          {t.pricing.title}
        </h1>
        <p className="mt-3 text-base text-slate-400">{t.pricing.subtitle}</p>
      </div>

      <PricingSection showHeader={false} />

      {/* Feature Comparison Matrix */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="mb-6 text-center text-2xl font-bold text-white">
          {lang === "ar" ? "مقارنة تفصيلية بين الخطط" : "Compare Plan Features"}
        </h2>
        <div className="glass-card overflow-x-auto rounded-2xl">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="border-b border-slate-800/80 text-slate-300">
                <th className="px-6 py-4 text-start font-semibold">
                  {lang === "ar" ? "الميزة" : "Feature"}
                </th>
                {t.pricing.plans.map((p) => (
                  <th
                    key={p.id}
                    className={`px-4 py-4 text-center font-bold ${
                      p.highlight ? "text-cyan-300" : "text-white"
                    }`}
                  >
                    {p.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {COMPARE_ROWS.map((row) => (
                <tr key={row.labelEn} className="hover:bg-slate-900/40">
                  <td className="px-6 py-3.5 text-slate-300">
                    {lang === "ar" ? row.labelAr : row.labelEn}
                  </td>
                  {row.vals.map((v, i) => (
                    <td key={i} className="px-4 py-3.5 text-center">
                      {v ? (
                        <Check className="mx-auto h-4 w-4 text-emerald-400" />
                      ) : (
                        <X className="mx-auto h-4 w-4 text-slate-600" />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <FaqSection />
    </div>
  );
}
