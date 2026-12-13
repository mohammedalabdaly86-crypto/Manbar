# دليل تجهيز ورفع تطبيق «مِنبر» إلى متجر Google Play

تم تحويل تطبيق **مِنبر (MINBAR)** إلى تطبيق أندرويد أصلي متكامل باستخدام **Capacitor 9** مع دعم **PWA** وملفات التثبيت والعمل دون اتصال.

## مواصفات حزمة أندرويد الجاهزة
- **معرّف الحزمة (Application ID):** `iq.minbar.app`
- **اسم التطبيق:** `مِنبر`
- **الحد الأدنى لنظام أندرويد:** Android 7.0 (`minSdk 24`)
- **الإصدار المستهدف للمتجر:** Android 16 (`targetSdk 36` / `compileSdk 36`)
- **الأيقونات وشاشة البداية:** أيقونات تكيّفية بجميع المقاسات (`mdpi` إلى `xxxhdpi`) وشاشة بداية داكنة (`#11131a`) متوافقة مع هوية مِنبر.
- **التكامل الأصلي:** تلوين شريط الحالة العلوي والسفلي، دعم زر الرجوع في أندرويد، ودعم RTL الكامل.

---

## خطوات استخراج ملف المتجر الموقّع (`.aab`)

### 1. إنشاء مفتاح التوقيع الرقمي (Keystore)
شغّل الأمر التالي على جهازك (بعد تنزيل المشروع وتثبيت Java JDK 21 / Android Studio):

```bash
keytool -genkey -v -keystore android/app/release-keystore.jks \
  -keyalg RSA -keysize 2048 -validity 10000 -alias minbar-release
```

### 2. إعداد ملف التوقيع
انسخ `android/keystore.properties.example` إلى `android/keystore.properties` وضع كلمات المرور الخاصة بمفتاحك:

```properties
storeFile=release-keystore.jks
storePassword=كلمة_مرور_المخزن
keyAlias=minbar-release
keyPassword=كلمة_مرور_المفتاح
```

### 3. بناء حزمة Google Play (`AAB`)
شغّل الأمر التالي لبناء واجهة الويب ومزامنتها وتصدير ملف المتجر النهائي:

```bash
npm install --legacy-peer-deps
npm run android:aab
```

سيتم إنشاء الملف الجاهز للرفع مباشرة في المسار:
`android/app/build/outputs/bundle/release/app-release.aab`

*(أو افتح مجلد `android/` داخل **Android Studio** واختر: `Build > Generate Signed App Bundle / APK > Android App Bundle`)*

---

## ملفات متجر Google Play Console الجاهزة
- **أيقونة المتجر عالية الدقة (512×512 PNG):** `public/pwa-512x512.png`
- **أيقونة قابلة للاقتصاص (Maskable):** `public/pwa-maskable-512x512.png`
- **ربط الروابط العميقة (Digital Asset Links):** `public/.well-known/assetlinks.json` (استبدل بصمة SHA-256 من Google Play App Signing).
