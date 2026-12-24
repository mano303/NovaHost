"use client";

import React from "react";
import Link from "next/link";
import {
  BookOpen,
  CloudUpload,
  Cpu,
  Database,
  Server,
  Terminal,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

export default function DocsPage() {
  const { lang } = useLanguage();
  const isAr = lang === "ar";
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
      {/* Header */}
      <div className="space-y-3">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1 text-xs font-semibold text-blue-300">
          <BookOpen className="h-3.5 w-3.5" />
          {isAr ? "التوثيق ودليل التشغيل" : "Documentation & Setup Guide"}
        </span>
        <h1 className="text-3xl font-extrabold text-white sm:text-4xl">
          {isAr ? "ابدأ مع NovaHost وارفع موقعك على Vercel" : "Get started with NovaHost & Vercel"}
        </h1>
        <p className="text-base text-slate-400 max-w-2xl">
          {isAr
            ? "دليل سريع لكيفية رفع واجهة الموقع على Vercel، وربطها لاحقاً بخادم VPS أو Pterodactyl لتشغيل بوتات حقيقية 24/7."
            : "A quick guide on deploying this frontend on Vercel and connecting a real VPS or Pterodactyl backend for 24/7 bot execution."}
        </p>
      </div>

      {/* Important Vercel Notice */}
      <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-5 flex items-start gap-4">
        <AlertTriangle className="h-6 w-6 text-amber-400 shrink-0 mt-0.5" />
        <div className="space-y-1.5 text-sm">
          <h3 className="font-bold text-amber-300">
            {isAr
              ? "ملاحظة مهمة بخصوص Vercel واستضافة البوتات"
              : "Important note about Vercel & 24/7 bots"}
          </h3>
          <p className="text-amber-100/85 leading-relaxed">
            {isAr
              ? "منصة Vercel مخصصة لاستضافة الواجهات الأمامية وواجهات Serverless (مثل هذا الموقع ولوحة التحكم)، ولا تدعم تشغيل بوتات Discord/Telegram بشكل مستمر 24/7 مباشرةً. الحل الاحترافي هو رفع هذا الموقع على Vercel وربطه بـ API يعمل على VPS (مثل Docker أو Pterodactyl Panel) لتنفيذ البوتات فعلياً."
              : "Vercel is built for frontends and serverless functions—it cannot run persistent 24/7 Discord/Telegram bots directly. The production architecture is hosting this dashboard on Vercel and connecting it to a VPS running Docker or Pterodactyl Panel via API."}
          </p>
        </div>
      </div>

      {/* Vercel Deploy Section */}
      <section id="vercel" className="glass-card rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
            <CloudUpload className="h-5 w-5" />
          </div>
          <h2 className="text-xl font-bold text-white">
            {isAr ? "1. رفع الموقع على Vercel" : "1. Deploy to Vercel"}
          </h2>
        </div>

        <ol className="space-y-3 text-sm text-slate-300 list-decimal list-inside leading-relaxed">
          <li>
            {isAr
              ? "ارفع ملفات المشروع إلى مستودع GitHub جديد."
              : "Push this project folder to a new GitHub repository."}
          </li>
          <li>
            {isAr
              ? "افتح موقع vercel.com واضغط Add New → Project ثم اختر المستودع."
              : "Go to vercel.com, click Add New → Project, and import the repo."}
          </li>
          <li>
            {isAr
              ? "سيتعرف Vercel تلقائياً على Next.js — اضغط Deploy مباشرةً بدون أي تعديلات!"
              : "Vercel auto-detects Next.js — click Deploy right away!"}
          </li>
        </ol>

        <div dir="ltr" className="rounded-xl border border-slate-800 bg-[#050811] p-4 font-mono text-xs text-slate-300 overflow-x-auto">
          <p className="text-slate-500"># Or deploy directly using Vercel CLI</p>
          <p className="mt-1"><span className="text-cyan-400">$</span> npm install</p>
          <p><span className="text-cyan-400">$</span> npm run build</p>
          <p><span className="text-cyan-400">$</span> npx vercel --prod</p>
        </div>
      </section>

      {/* Architecture Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="glass-card rounded-2xl p-6 space-y-3">
          <Server className="h-6 w-6 text-cyan-400" />
          <h3 className="font-bold text-white">
            {isAr ? "ربط مع VPS / Pterodactyl" : "Connect VPS / Pterodactyl"}
          </h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            {isAr
              ? "ثبّت Pterodactyl Panel + Wings على سيرفر Linux VPS، ثم استبدل دوال المحاكاة في Dashboard باستدعاءات API حقيقية."
              : "Install Pterodactyl Panel + Wings on a Linux VPS, then wire the dashboard controls to its Client API."}
          </p>
        </div>

        <div className="glass-card rounded-2xl p-6 space-y-3">
          <Database className="h-6 w-6 text-purple-400" />
          <h3 className="font-bold text-white">
            {isAr ? "تسجيل الدخول وقاعدة البيانات" : "Auth & Database"}
          </h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            {isAr
              ? "يمكنك إضافة NextAuth / Clerk لحسابات المستخدمين وربط PostgreSQL (عبر Prisma أو Supabase) لحفظ السيرفرات والخطط."
              : "Add NextAuth or Clerk for authentication and PostgreSQL (via Prisma or Supabase) to persist users and billing."}
          </p>
        </div>

        <div className="glass-card rounded-2xl p-6 space-y-3">
          <Cpu className="h-6 w-6 text-emerald-400" />
          <h3 className="font-bold text-white">
            {isAr ? "بوابات الدفع" : "Billing Integration"}
          </h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            {isAr
              ? "اربط Stripe أو Paymob أو NOWPayments لتفعيل الاشتراكات الشهرية والسنوية ورصيد الحساب (Credits)."
              : "Integrate Stripe, Paymob, or NOWPayments for monthly/yearly subscriptions and prepaid credits."}
          </p>
        </div>
      </div>

      {/* CTA */}
      <div className="flex items-center justify-between flex-wrap gap-4 rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
        <div className="flex items-center gap-3">
          <Terminal className="h-6 w-6 text-blue-400" />
          <span className="text-sm font-semibold text-white">
            {isAr ? "هل تريد تجربة لوحة التحكم التفاعلية الآن؟" : "Ready to try the interactive dashboard?"}
          </span>
        </div>
        <Link
          href="/dashboard"
          className="btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white"
        >
          <span>{isAr ? "افتح لوحة التحكم" : "Open Dashboard"}</span>
          <ArrowIcon className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
