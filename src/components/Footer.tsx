"use client";

import React from "react";
import Link from "next/link";
import { Cpu, Github, ShieldCheck } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

export function Footer() {
  const { t, lang } = useLanguage();

  return (
    <footer className="border-t border-slate-800/70 bg-[#04060c] mt-20">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5 text-white w-fit">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-purple-600 to-cyan-500">
                <Cpu className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold">{t.brand}</span>
            </Link>
            <p className="max-w-md text-sm leading-relaxed text-slate-400">
              {t.footer.desc}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              {lang === "ar" ? "جميع الأنظمة تعمل بكفاءة 99.98%" : "All Systems Operational — 99.98%"}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white">{t.footer.cols.product}</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link href="/#features" className="hover:text-white transition-colors">
                  {t.nav.features}
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-white transition-colors">
                  {t.nav.pricing}
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-white transition-colors">
                  {t.nav.dashboard}
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white">{t.footer.cols.resources}</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link href="/docs" className="hover:text-white transition-colors">
                  {t.nav.docs}
                </Link>
              </li>
              <li>
                <Link href="/docs#vercel" className="hover:text-white transition-colors">
                  {lang === "ar" ? "دليل الرفع على Vercel" : "Vercel Deploy Guide"}
                </Link>
              </li>
              <li>
                <Link href="/pricing#faq" className="hover:text-white transition-colors">
                  {t.faq.badge}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-800/70 pt-6 sm:flex-row text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {t.brand} ({t.brandEn}). {t.footer.rights}
          </p>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-slate-400">
              <ShieldCheck className="h-4 w-4 text-blue-400" />
              DDoS Protected
            </span>
            <Link
              href="/docs"
              className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
            >
              <Github className="h-4 w-4" />
              Next.js 15
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
