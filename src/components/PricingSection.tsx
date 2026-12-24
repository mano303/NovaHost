"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Sparkles, CreditCard, Coins, Shield } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

export function PricingSection({ showHeader = true }: { showHeader?: boolean }) {
  const { t } = useLanguage();
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");

  return (
    <section id="pricing" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      {showHeader && (
        <div className="mx-auto max-w-2xl text-center mb-12">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 px-3.5 py-1 text-xs font-semibold text-purple-300">
            <Sparkles className="h-3.5 w-3.5" />
            {t.pricing.badge}
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {t.pricing.title}
          </h2>
          <p className="mt-3 text-base text-slate-400 leading-relaxed">
            {t.pricing.subtitle}
          </p>
        </div>
      )}

      {/* Billing toggle */}
      <div className="flex items-center justify-center mb-10">
        <div className="inline-flex items-center gap-1 rounded-full border border-slate-800 bg-slate-900/70 p-1">
          <button
            onClick={() => setBilling("monthly")}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition-all ${
              billing === "monthly"
                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30"
                : "text-slate-400 hover:text-white"
            }`}
          >
            {t.pricing.monthly}
          </button>
          <button
            onClick={() => setBilling("yearly")}
            className={`flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-all ${
              billing === "yearly"
                ? "bg-purple-600 text-white shadow-lg shadow-purple-600/30"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <span>{t.pricing.yearly}</span>
            <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
              {t.pricing.saveBadge}
            </span>
          </button>
        </div>
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {t.pricing.plans.map((plan) => {
          const price =
            billing === "monthly" ? plan.priceMonthly : plan.priceYearly;
          const isFree = price === 0;

          return (
            <div
              key={plan.id}
              className={`relative flex flex-col rounded-2xl p-6 transition-all ${
                plan.highlight
                  ? "border-2 border-blue-500/60 bg-gradient-to-b from-blue-950/40 via-[#0d1428] to-[#0a0f1f] shadow-2xl shadow-blue-500/15"
                  : "glass-card glass-card-hover"
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-3.5 inset-x-0 flex justify-center">
                  <span className="rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-3.5 py-1 text-[11px] font-bold text-white shadow-lg">
                    {t.pricing.popular}
                  </span>
                </div>
              )}

              <div>
                <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400 min-h-[34px]">
                  {plan.desc}
                </p>

                <div className="mt-5 flex items-baseline gap-1 font-mono">
                  <span className="text-4xl font-extrabold text-white">
                    ${price}
                  </span>
                  {!isFree && (
                    <span className="text-xs text-slate-400">
                      {billing === "monthly" ? t.pricing.perMonth : t.pricing.perYear}
                    </span>
                  )}
                </div>
              </div>

              {/* Resource specs */}
              <div className="mt-6 grid grid-cols-2 gap-2 rounded-xl border border-slate-800/80 bg-slate-950/50 p-3 text-xs font-mono">
                <div className="text-cyan-300">{plan.ram}</div>
                <div className="text-blue-300">{plan.cpu}</div>
                <div className="text-purple-300">{plan.storage}</div>
                <div className="text-slate-300">{plan.slots}</div>
              </div>

              <ul className="mt-6 flex-1 space-y-2.5 text-sm text-slate-300">
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
                  <span>{plan.backups}</span>
                </li>
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <Check className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/dashboard"
                className={`mt-6 flex w-full items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
                  plan.highlight
                    ? "btn-primary text-white"
                    : "border border-slate-700 bg-slate-800/70 text-white hover:border-blue-500/50 hover:bg-slate-800"
                }`}
              >
                {isFree ? t.pricing.ctaFree : t.pricing.ctaSelect}
              </Link>
            </div>
          );
        })}
      </div>

      {/* Payment methods strip */}
      <div className="mt-10 flex flex-wrap items-center justify-center gap-6 rounded-2xl border border-slate-800/70 bg-slate-900/30 px-6 py-4 text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <CreditCard className="h-4 w-4 text-blue-400" />
          <span>Stripe / Cards</span>
        </div>
        <div className="flex items-center gap-2">
          <Coins className="h-4 w-4 text-purple-400" />
          <span>Crypto (USDT / BTC)</span>
        </div>
        <div className="flex items-center gap-2">
          <Shield className="h-4 w-4 text-cyan-400" />
          <span>{t.pricing.paymentNote}</span>
        </div>
      </div>
    </section>
  );
}
