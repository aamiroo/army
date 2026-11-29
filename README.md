# درجات ارتش جمهوری اسلامی ایران · Ranks of the Islamic Republic of Iran Army

A bilingual, static, scroll-driven reference site for the ranks and command structure of the Islamic Republic of Iran Army.

وب‌سایتی دوزبانه و ایستا برای نمایش درجات و ساختار فرماندهی ارتش جمهوری اسلامی ایران.

---

## English

### Overview

This project is a **dependency-free, front-end-only** website built with HTML, CSS, and vanilla JavaScript. The default language is Persian with an **RTL** layout; English (**LTR**) is available from the language toggle. Most dynamic content is generated from `data.js`.

### Current features

- **Bilingual UI** — Persian (default, RTL) and English (LTR), with the selected language stored in `localStorage`.
- **Hero section** — fixed hero with emblem, canvas particle background, scroll/parallax behavior, and reduced-motion handling.
- **Rank categories and detail modal** — 21 rank entries across 5 categories, rendered as interactive cards with keyboard support, detail dialog, previous/next navigation, and arrow-key navigation.
- **Hierarchy timeline** — ranks displayed in ascending order in a timeline view.
- **Organizational structure section** — scroll-driven soldier visualization with a sticky personnel counter, progressive reveal, active level state, and data-driven values from `hierarchyData`.
- **Sticky navigation** — appears after the hero, includes section links, scroll-spy active state, and language toggle.
- **Accessibility basics** — skip link, main landmark, focus-visible styles, keyboard-operable controls, dialog semantics/focus handling, and polite live-region announcements for meaningful soldier-counter changes.
- **Reduced motion** — respects `prefers-reduced-motion: reduce` for animations and scroll behavior where applicable.

### Data model

- `data.js` defines:
  - `CAT_META` — category metadata.
  - `CAT_ORDER` — category display order.
  - `ranks` — rank entries used by rank cards, modal, and timeline.
  - `hierarchyData` — organizational echelons used by the soldier visualization.
- `app.js` contains UI strings (`I18N`), rendering, interactions, observers, and accessibility behavior.
- `style.css` contains tokens, layout, responsive rules, component styles, and overrides.

### Project structure

```text
army/
├── index.html
├── app.js
├── data.js
├── style.css
├── fonts/
│   ├── fonts.css
│   ├── doran/
│   ├── plex/
│   └── vazir/
├── darage/                    # Rank insignia PNG assets referenced by data.js
├── image/                     # Image assets
├── images/
│   ├── hero-bg.jpg
│   ├── Seal_of_the_Islamic_Republic_of_Iran_Army.svg
│   ├── soldier-silhouette.png
│   ├── apple-touch-icon.png
│   ├── favicon-32.png
│   ├── favicon.ico
│   └── ranks/                 # SVG files present in repo; not the primary runtime insignia source
└── README.md
```

### Running locally

No build step or package install is required.

```bash
# Option A: open directly
open index.html

# Option B: serve locally (recommended)
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

### Notes

- `ranks` currently contains **21** entries; the intro copy in `index.html` mentions 22 ranks. Keep data and copy aligned if you edit content.
- `hierarchyData` drives the soldier/organization section. Counter values are derived from the configured range values.
- `images/ranks/*.svg` and some files under `image/` are present in the repository but are not primary runtime dependencies for the current UI.
- `.venv/` and `U.S. Army Ranks_2026-09-13T08-18-42.html` are ignored by `.gitignore` if present locally.

---

## فارسی

### معرفی

این پروژه یک وب‌سایت **ایستا و بدون وابستگی** با HTML، CSS و JavaScript خام است. زبان پیش‌فرض فارسی با چیدمان **راست‌به‌چپ** است و زبان انگلیسی (**چپ‌به‌راست**) از طریق دکمه تغییر زبان در دسترس است. بخش زیادی از محتوای پویا از `data.js` ساخته می‌شود.

### قابلیت‌های فعلی

- **رابط کاربری دوزبانه** — فارسی (پیش‌فرض، RTL) و انگلیسی (LTR) با ذخیره انتخاب زبان در `localStorage`.
- **بخش قهرمان (Hero)** — شامل نشان، پس‌زمینه ذرات Canvas، رفتار اسکرول/پارالاکس و رعایت حالت کاهش حرکت.
- **دسته‌بندی درجات و پنجره جزئیات** — ۲۱ درجه در ۵ دسته، با کارت‌های تعاملی، پشتیبانی صفحه‌کلید، دیالوگ جزئیات، ناوبری قبلی/بعدی و کلیدهای جهت‌دار.
- **خط زمان سلسله‌مراتب** — نمایش درجات به ترتیب صعودی.
- **بخش ساختار سازمانی** — ویژوال‌سازی سرباز با شمارنده چسبان، نمایش تدریجی هنگام اسکرول، وضعیت سطح فعال و مقادیر مبتنی بر `hierarchyData`.
- **ناوبری چسبان** — نمایش پس از عبور از Hero، لینک بخش‌ها، هایلایت بخش فعال و دکمه تغییر زبان.
- **مبانی دسترس‌پذیری** — لینک پرش به محتوا، لندمارک `main`، حالت‌های focus-visible، کنترل‌های قابل استفاده با صفحه‌کلید، رفتار دیالوگ و اعلام تغییرات معنادار شمارنده سازمانی با `aria-live="polite"`.
- **کاهش حرکت** — رعایت `prefers-reduced-motion: reduce` در انیمیشن‌ها و رفتارهای مرتبط.

### مدل داده

- `data.js` شامل:
  - `CAT_META` — متادیتای دسته‌ها.
  - `CAT_ORDER` — ترتیب نمایش دسته‌ها.
  - `ranks` — داده درجات برای کارت‌ها، دیالوگ و خط زمان.
  - `hierarchyData` — سطوح سازمانی برای بخش ویژوال‌سازی سرباز.
- `app.js` شامل رشته‌های رابط کاربری (`I18N`)، رندر، تعاملات، observerها و رفتارهای دسترس‌پذیری است.
- `style.css` شامل توکن‌ها، چیدمان، قواعد ریسپانسیو، استایل اجزا و overrideهاست.

### ساختار پروژه

```text
army/
├── index.html
├── app.js
├── data.js
├── style.css
├── fonts/
│   ├── fonts.css
│   ├── doran/
│   ├── plex/
│   └── vazir/
├── darage/                    # تصاویر PNG نشان درجات که در data.js استفاده می‌شوند
├── image/                     # فایل‌های تصویری
├── images/
│   ├── hero-bg.jpg
│   ├── Seal_of_the_Islamic_Republic_of_Iran_Army.svg
│   ├── soldier-silhouette.png
│   ├── apple-touch-icon.png
│   ├── favicon-32.png
│   ├── favicon.ico
│   └── ranks/                 # فایل‌های SVG موجود در مخزن؛ منبع اصلی نشان‌ها در اجرای فعلی نیستند
└── README.md
```

### اجرای محلی

نیازی به نصب وابستگی یا مرحله ساخت نیست.

```bash
# روش اول: باز کردن مستقیم
open index.html

# روش دوم: اجرای سرور محلی (پیشنهادی)
python3 -m http.server 8000
```

سپس به <http://localhost:8000> بروید.

### نکات

- آرایه `ranks` در حال حاضر **۲۱** مورد دارد؛ متن مقدمه در `index.html` به ۲۲ درجه اشاره می‌کند. در صورت ویرایش محتوا، این دو را هماهنگ کنید.
- بخش سازمان/سرباز از `hierarchyData` تغذیه می‌شود و مقادیر شمارنده از بازه‌های تعریف‌شده محاسبه می‌شوند.
- `images/ranks/*.svg` و برخی فایل‌های پوشه `image/` در مخزن وجود دارند اما وابستگی اصلی رابط فعلی نیستند.
- در صورت وجود محلی، `.venv/` و `U.S. Army Ranks_2026-09-13T08-18-42.html` توسط `.gitignore` نادیده گرفته می‌شوند.

---

## Credits / Attribution

- **Rank insignia** — PNG files under `darage/` referenced by `data.js`.
- **Army seal** — `images/Seal_of_the_Islamic_Republic_of_Iran_Army.svg`.
- **Soldier silhouette** — `images/soldier-silhouette.png` used by the organizational counter.
- **Fonts** — Doran and Vazirmatn are bundled locally under `fonts/` and declared in `fonts/fonts.css`.
- **Rank/content data** — informational content based on public sources, as reflected in the site footer.

## License

No license file is currently included in this repository. All rights reserved by default unless a license is added by the project owner.
