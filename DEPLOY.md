# نشر تكامل على Render

الكود جاهز بالكامل للنشر، ومجرَّب `npm run build` محلياً بنجاح. اتبع الخطوات التالية:

---

## الخطوات (مرة واحدة فقط)

### 1) أنشئ حساب GitHub ثم أنشئ Repository فاضي

- افتح https://github.com/new
- Repository name: `takamul`
- خليه **Public** (أبسط لـ Render الخطة المجانية)
- **مهم:** متعملش ✓ على "Add a README" ولا .gitignore ولا license (المشروع عنده بالفعل)
- اضغط **Create repository**

### 2) ارفع الكود من جهازك

افتح PowerShell/cmd في مجلد المشروع:

```bash
cd C:\Users\Pc_M\Downloads\takamul
git remote add origin https://github.com/<اسم-المستخدم-عندك>/takamul.git
git push -u origin main
```

لو طلب منك login، GitHub بيستخدم Personal Access Token (مش الباسورد العادي). روح على:
https://github.com/settings/tokens → Generate new token (classic) → Scope: **repo** → انسخ التوكن والصقه بدل الباسورد.

### 3) اربط Render بالـ Repository

- افتح https://render.com وسجّل بـ GitHub (أسهل خيار)
- من الـ Dashboard → اضغط **New +** → **Blueprint**
- اختار الـ Repo `takamul`
- Render هيلقى ملف `render.yaml` تلقائياً ويعرض:
  - **Service name:** takamul
  - **Region:** Frankfurt
  - **Plan:** Free
- اضغط **Apply**

### 4) انتظر البناء (٣–٥ دقايق)

- Render هيعمل: `npm install && npm run build` ثم `npm run start`
- بعد النجاح هيطلعلك URL زي:
  `https://takamul.onrender.com`

افتح الرابط ده على جوالك — المنصة هتشتغل على أي جهاز بأي وقت ✅

---

## التحديثات بعد النشر

أي تعديل بعد كده:

```bash
git add -A
git commit -m "وصف التغيير"
git push
```

Render هيعيد النشر تلقائياً خلال ٢–٣ دقايق.

---

## تحذيرات مهمة بخصوص الخطة المجانية

- **الـ service بتنام بعد ١٥ دقيقة** من آخر زيارة. أول فتحة بعد النوم بتاخد ٢٠–٥٠ ثانية علشان "تصحى". التحميلات اللي بعدها فورية.
- **٥٠٠ ساعة بناء شهرياً** (كافية جداً).
- لو عايز الـ service يبقى صاحي دايماً: ارفعها لخطة Starter ٧ دولار/شهر.

---

## لو حبيت رابط مؤقت دلوقتي (ثواني)

قبل ما تخلّص خطوات Render، تقدر تجرّب المنصة على جوالك فوراً:

```bash
cd C:\Users\Pc_M\Downloads\takamul
npm run dev
# في نافذة PowerShell تانية:
npx --yes localtunnel --port 3400
```

اللي هيطلعلك `https://xxxxx.loca.lt` افتحه على الموبايل.

---

## مشاكل شائعة

- **Build failed (TypeScript)** — المشروع مجرَّب محلياً؛ لو ظهر خطأ بسبب اختلاف نسخة Node، تأكد إن `NODE_VERSION=20` في render.yaml.
- **صفحة فاضية بعد الـ build** — افتح `/` مش `/dashboard`.
- **الخريطة مش بتظهر** — طبيعي تاخد ثانية تحمّل tiles من OpenStreetMap أول مرة.

---

## الكود جاهز

الـ commit الأولاني موجود. فقط push على GitHub وربط Render.
