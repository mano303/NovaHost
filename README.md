# NovaHost — Cloud Bot Hosting Platform (Vercel-Ready)

منصة استضافة بوتات وتطبيقات شبيهة بـ `bot-hosting.net` مبنية بـ **Next.js 15 + TypeScript + Tailwind CSS** مع دعم كامل للغة العربية (RTL) والإنجليزية (LTR)، وتصميم داكن عصري، ولوحة تحكم تفاعلية (Interactive Dashboard).

## الصفحات المتاحة
- `/` — الصفحة الرئيسية (Hero مع Terminal تفاعلي، اللغات المدعومة، المميزات، أنواع الاستضافة، الأسعار، الأسئلة الشائعة).
- `/pricing` — صفحة الأسعار مع تبديل شهري/سنوي وجدول مقارنة بين الخطط.
- `/dashboard` — لوحة تحكم تفاعلية كاملة (تشغيل/إيقاف/إعادة تشغيل، Console بأوامر حية، محرر ملفات، متغيرات البيئة `.env`، نسخ احتياطي، إعدادات، وإضافة تطبيقات جديدة).
- `/docs` — دليل الرفع على Vercel وربط خادم VPS/Pterodactyl لاحقاً.

## التشغيل محلياً
```bash
npm install
npm run dev
```

## الرفع على Vercel
1. ارفع المشروع على GitHub.
2. افتح [vercel.com](https://vercel.com) واضغط **Add New → Project**.
3. اختر المستودع واضغط **Deploy**.

> **ملاحظة مهمة:** منصة Vercel تستضيف الموقع ولوحة التحكم والـ APIs بنجاح، لكن لتشغيل بوتات Discord/Telegram بشكل فعلي 24/7 يمكنك ربط لوحة التحكم لاحقاً بخادم VPS يعمل عليه Docker أو Pterodactyl Panel.
