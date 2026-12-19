# موقع إلهام حمدان معتب | Elham Hamdan Moteab Portfolio

React + Vite + Tailwind CSS + Framer Motion + React Three Fiber. عربي / English، داكن / فاتح.

## 1) المتطلبات على ويندوز
1. ثبّتي **Node.js LTS** من https://nodejs.org (يتضمن npm).
2. تحققي من التثبيت: افتحي PowerShell واكتبي `node -v` و `npm -v`.
3. (للنشر عبر GitHub Pages) ثبّتي **Git** من https://git-scm.com

## 2) التشغيل محلياً
```powershell
cd elham-portfolio
npm install
npm run dev
```
افتحي الرابط الظاهر (عادةً http://localhost:5173).

## 3) نسخة الإنتاج
```powershell
npm run build      # ينشئ مجلد dist
npm run preview    # لمعاينة النسخة النهائية
```

## 4) النشر

### أ) Vercel (الأسهل)
1. ارفعي المشروع إلى مستودع GitHub.
2. من https://vercel.com سجّلي بحساب GitHub ← Add New Project ← اختاري المستودع ← Deploy.
(الإعدادات تُكتشف تلقائياً: Vite، أمر البناء `npm run build`، المجلد `dist`.)

### ب) GitHub Pages
1. أنشئي مستودعاً جديداً على https://github.com/elhammot3eab ثم نفّذي:
```powershell
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/elhammot3eab/YOUR-REPO.git
git push -u origin main
```
2. في المستودع: Settings ← Pages ← Source = **GitHub Actions**.
3. أي `push` إلى الفرع main ينشر الموقع تلقائياً (الملف `.github/workflows/deploy.yml`).
   الرابط سيكون: `https://elhammot3eab.github.io/YOUR-REPO/`

بديل يدوي: `npm run deploy` (ينشر مجلد dist إلى الفرع gh-pages، ثم Settings ← Pages ← Branch = gh-pages).

## 5) ما الذي تعدّلينه؟
| الملف | الغرض |
|---|---|
| `src/config.js` | البريد الإلكتروني (ضعي بريدك وغيّري `emailConfirmed` إلى `true`)، الروابط، نموذج التواصل (Formspree اختياري)، مدة كل قسم في العرض |
| `src/i18n/content.js` | كل النصوص العربية والإنجليزية |
| `public/cv/Elham-Hamdan-Moteab-CV.pdf` | ملف السيرة الذاتية (زر Download CV) |
| `src/index.css` و `tailwind.config.js` | الألوان والخطوط |

## ملاحظات
- العرض التلقائي يتوقف تلقائياً عند التمرير أو اللمس أو الضغط على أي رابط، ويقف عند القسم الأخير.
- على الأجهزة الضعيفة أو عند تفعيل "تقليل الحركة" أو عدم دعم WebGL تظهر خلفية CSS بديلة أنيقة.
- لم تُضف مشاريع بروابط أو شهادات أو شهادات تقدير أو خبرات وهمية.
