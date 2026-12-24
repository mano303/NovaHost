"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Database,
  FolderGit2,
  Globe2,
  HardDriveDownload,
  Layers,
  Rocket,
  ShieldCheck,
  Terminal,
  Zap,
  CheckCircle2,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { PricingSection } from "@/components/PricingSection";
import { FaqSection } from "@/components/FaqSection";

const RUNTIME_BADGES = [
  { name: "Node.js", color: "text-emerald-400 border-emerald-500/20 bg-emerald-500/5" },
  { name: "Python", color: "text-yellow-300 border-yellow-500/20 bg-yellow-500/5" },
  { name: "Discord.js", color: "text-indigo-400 border-indigo-500/20 bg-indigo-500/5" },
  { name: "Telegram", color: "text-sky-400 border-sky-500/20 bg-sky-500/5" },
  { name: "Go", color: "text-cyan-300 border-cyan-500/20 bg-cyan-500/5" },
  { name: "Rust", color: "text-orange-400 border-orange-500/20 bg-orange-500/5" },
  { name: "Bun", color: "text-pink-300 border-pink-500/20 bg-pink-500/5" },
  { name: "PHP", color: "text-violet-400 border-violet-500/20 bg-violet-500/5" },
  { name: "PostgreSQL", color: "text-blue-400 border-blue-500/20 bg-blue-500/5" },
  { name: "MongoDB", color: "text-emerald-300 border-emerald-500/20 bg-emerald-500/5" },
  { name: "Redis", color: "text-rose-400 border-rose-500/20 bg-rose-500/5" },
  { name: "Lavalink", color: "text-purple-400 border-purple-500/20 bg-purple-500/5" },
];

const FEATURE_ICONS: Record<string, React.ReactNode> = {
  pool: <Layers className="h-5 w-5 text-blue-400" />,
  console: <Terminal className="h-5 w-5 text-cyan-400" />,
  db: <Database className="h-5 w-5 text-purple-400" />,
  files: <FolderGit2 className="h-5 w-5 text-emerald-400" />,
  backups: <HardDriveDownload className="h-5 w-5 text-amber-400" />,
  domains: <Globe2 className="h-5 w-5 text-pink-400" />,
};

export default function HomePage() {
  const { t, lang } = useLanguage();
  const ArrowIcon = lang === "ar" ? ArrowLeft : ArrowRight;

  return (
    <div className="relative">
      {/* Ambient background glow */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[540px] w-[900px] -translate-x-1/2 rounded-full bg-blue-600/15 blur-[130px]" />
        <div className="absolute top-60 -right-24 h-[420px] w-[420px] rounded-full bg-purple-600/15 blur-[120px]" />
        <div className="absolute inset-0 bg-grid opacity-70" />
      </div>

      {/* HERO SECTION */}
      <section className="mx-auto max-w-7xl px-4 pt-16 pb-20 sm:px-6 lg:px-8 lg:pt-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Copy */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-start">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold text-blue-300">
              <Zap className="h-3.5 w-3.5 text-cyan-400" />
              <span>{t.hero.badge}</span>
            </div>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-[54px]">
              {t.hero.titleStart}{" "}
              <span className="text-gradient block mt-1">
                {t.hero.titleHighlight}
              </span>
            </h1>

            <p className="mx-auto max-w-xl text-base leading-relaxed text-slate-300 lg:mx-0 sm:text-lg">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
              <Link
                href="/dashboard"
                className="btn-primary flex w-full items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-bold text-white sm:w-auto"
              >
                <Rocket className="h-4 w-4" />
                <span>{t.hero.ctaPrimary}</span>
                <ArrowIcon className="h-4 w-4" />
              </Link>

              <Link
                href="/pricing"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/70 px-7 py-3.5 text-sm font-semibold text-slate-200 transition-colors hover:border-blue-500/40 hover:bg-slate-800 hover:text-white sm:w-auto"
              >
                <span>{t.hero.ctaSecondary}</span>
              </Link>
            </div>

            <p className="flex items-center justify-center gap-2 text-xs text-slate-400 lg:justify-start">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              <span>{t.hero.noCard}</span>
            </p>
          </div>

          {/* Interactive Hero Terminal Preview */}
          <div className="lg:col-span-6">
            <div className="relative animate-float">
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-blue-600/30 via-purple-600/30 to-cyan-500/30 blur-xl" />
              <div
                dir="ltr"
                className="relative overflow-hidden rounded-2xl border border-slate-700/70 bg-[#070b15]/95 shadow-2xl"
              >
                {/* Terminal top bar */}
                <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/80 px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-rose-500/90" />
                    <span className="h-3 w-3 rounded-full bg-amber-400/90" />
                    <span className="h-3 w-3 rounded-full bg-emerald-400/90" />
                  </div>
                  <div className="font-mono text-xs text-slate-400">
                    novaguard-bot • Node.js 22
                  </div>
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Online
                  </div>
                </div>

                {/* Console output */}
                <div className="space-y-2 p-5 font-mono text-xs sm:text-[13px] leading-relaxed">
                  <p className="text-slate-400">
                    <span className="text-cyan-400">$</span> novahost deploy --runtime node22
                  </p>
                  <p className="text-slate-300">
                    <span className="text-slate-500">[08:51:02]</span>{" "}
                    <span className="text-blue-400">[INFO]</span> Allocating 1024 MB RAM &amp; 50% vCPU...
                  </p>
                  <p className="text-slate-300">
                    <span className="text-slate-500">[08:51:03]</span>{" "}
                    <span className="text-blue-400">[INFO]</span> Installing dependencies (discord.js v14)...
                  </p>
                  <p className="text-slate-300">
                    <span className="text-slate-500">[08:51:05]</span>{" "}
                    <span className="text-purple-400">[SSL]</span> Reverse proxy active: eu-01.novahost.dev
                  </p>
                  <p className="text-emerald-300">
                    <span className="text-slate-500">[08:51:06]</span>{" "}
                    <span className="font-bold text-emerald-400">[READY]</span> Logged in as NovaGuard#4821 (19ms)
                  </p>

                  {/* Mini metrics bar */}
                  <div className="mt-5 grid grid-cols-3 gap-3 border-t border-slate-800/90 pt-4">
                    <div className="rounded-lg bg-slate-900/80 p-2.5">
                      <div className="text-[10px] text-slate-400 uppercase">RAM</div>
                      <div className="mt-0.5 text-sm font-bold text-cyan-300">342 / 1024 MB</div>
                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                        <div className="h-full w-1/3 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />
                      </div>
                    </div>
                    <div className="rounded-lg bg-slate-900/80 p-2.5">
                      <div className="text-[10px] text-slate-400 uppercase">CPU</div>
                      <div className="mt-0.5 text-sm font-bold text-purple-300">18%</div>
                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                        <div className="h-full w-1/5 rounded-full bg-gradient-to-r from-purple-500 to-blue-500" />
                      </div>
                    </div>
                    <div className="rounded-lg bg-slate-900/80 p-2.5">
                      <div className="text-[10px] text-slate-400 uppercase">Uptime</div>
                      <div className="mt-0.5 text-sm font-bold text-emerald-300">99.98%</div>
                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                        <div className="h-full w-[98%] rounded-full bg-emerald-400" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4">
          {t.hero.stats.map((stat) => (
            <div
              key={stat.label}
              className="glass-card rounded-2xl p-5 text-center"
            >
              <div className="font-mono text-2xl font-extrabold text-gradient sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs font-medium text-slate-400 sm:text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SUPPORTED RUNTIMES */}
      <section className="border-y border-slate-800/60 bg-slate-950/50 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-xl font-bold text-white sm:text-2xl">
            {t.runtimes.title}
          </h2>
          <p className="mt-2 text-sm text-slate-400">{t.runtimes.subtitle}</p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
            {RUNTIME_BADGES.map((rt) => (
              <span
                key={rt.name}
                className={`rounded-full border px-4 py-1.5 font-mono text-xs font-semibold ${rt.color}`}
              >
                {rt.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES BENTO GRID */}
      <section
        id="features"
        className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-2xl text-center mb-14">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1 text-xs font-semibold text-blue-300">
            <Bot className="h-3.5 w-3.5" />
            {t.features.badge}
          </span>
          <h2 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">
            {t.features.title}
          </h2>
          <p className="mt-3 text-base text-slate-400">{t.features.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {t.features.items.map((feat) => (
            <div
              key={feat.id}
              className="glass-card glass-card-hover rounded-2xl p-6"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/90">
                {FEATURE_ICONS[feat.id]}
              </div>
              <h3 className="text-lg font-bold text-white">{feat.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {feat.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* DEPLOYMENT TYPES */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-12">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold text-cyan-300">
            <Layers className="h-3.5 w-3.5" />
            {t.deployments.badge}
          </span>
          <h2 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">
            {t.deployments.title}
          </h2>
          <p className="mt-3 text-base text-slate-400">
            {t.deployments.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {t.deployments.items.map((item) => (
            <div
              key={item.tag}
              className="glass-card glass-card-hover flex flex-col rounded-2xl p-6"
            >
              <span className="w-fit rounded-md border border-blue-500/30 bg-blue-500/10 px-2.5 py-0.5 font-mono text-[11px] font-bold text-blue-300">
                {item.tag}
              </span>
              <h3 className="mt-3 text-lg font-bold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400 flex-1">
                {item.desc}
              </p>
              <ul className="mt-4 space-y-1.5 border-t border-slate-800/80 pt-4 text-xs text-slate-300">
                {item.specs.map((sp) => (
                  <li key={sp} className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                    <span>{sp}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING PREVIEW */}
      <PricingSection />

      {/* FAQ */}
      <FaqSection />

      {/* FINAL CTA */}
      <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-blue-500/30 bg-gradient-to-br from-blue-950/60 via-[#0d142a] to-purple-950/60 p-10 text-center sm:p-14">
          <div className="absolute -top-20 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-blue-500/20 blur-[90px]" />
          <h2 className="relative text-3xl font-extrabold text-white sm:text-4xl">
            {t.ctaBanner.title}
          </h2>
          <p className="relative mx-auto mt-3 max-w-xl text-base text-slate-300">
            {t.ctaBanner.subtitle}
          </p>
          <div className="relative mt-7">
            <Link
              href="/dashboard"
              className="btn-primary inline-flex items-center gap-2 rounded-xl px-8 py-3.5 text-sm font-bold text-white"
            >
              <Terminal className="h-4 w-4" />
              <span>{t.ctaBanner.button}</span>
              <ArrowIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
