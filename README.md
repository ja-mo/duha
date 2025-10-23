# Duha - قرآن کریم متن‌ها

یک پروژه Node.js برای دریافت و ذخیره‌سازی متون سوره‌های قرآن کریم از API عمومی.

**Duha** - A Node.js project to fetch and store Quranic chapters from public APIs.

## 📋 توضیحات / Description

این پروژه تمام ۱۱۴ سوره قرآن کریم را از API عمومی دریافت می‌کند و آن‌ها را در ساختار پوشه‌ای سازمان‌یافته ذخیره می‌کند. این داده‌ها می‌توانند برای اپلیکیشن‌های موبایلی (مثل Yasin) یا وب استفاده شوند.

This project fetches all 114 Quranic chapters from a public API and stores them in an organized folder structure. This data can be used for mobile applications (like Yasin) or web services.

## 🗂️ ساختار پروژه / Project Structure

```
duha/
├── meta/                          # متادیتای سوره‌ها (Surah metadata)
│   └── surah_list.json           # لیست تمام ۱۱۴ سوره
├── surahs/                        # پوشه‌های سوره‌های قرآن
│   ├── 001_al-faatiha/           # سوره فاتحه
│   ├── 002_al-baqara/            # سوره بقره
│   ├── ...
│   └── 114_an-naas/              # سوره ناس
├── scripts/
│   └── fetch_surahs.js           # اسکریپت دریافت و ذخیره‌سازی
├── package.json
└── README.md
```

### متادیتا (Metadata) - `meta/surah_list.json`

هر سوره دارای اطلاعات زیر است:

```json
{
  "number": 1,
  "name": "سُورَةُ ٱلْفَاتِحَةِ",
  "englishName": "Al-Faatiha",
  "englishNameTranslation": "The Opening",
  "numberOfAyahs": 7,
  "revelationType": "Meccan"
}
```

### متن سوره‌ها / Surah Texts

هر سوره در پوشه‌ای مجزا ذخیره شده است:
- فایل: `text_ar.json` - متن عربی هر سوره
- نام‌گذاری: `NNN_english-name/` (مثال: `001_al-faatiha/`)

## 🚀 نحوه استفاده / Usage

### نصب Dependencies

```bash
npm install
```

### اجرای اسکریپت برای دریافت سوره‌ها

```bash
node scripts/fetch_surahs.js
```

این اسکریپت:
1. لیست تمام سوره‌ها را از API دریافت می‌کند
2. اطلاعات آن‌ها را در `meta/surah_list.json` ذخیره می‌کند
3. متن عربی هر سوره را دریافت و در پوشه مربوطه ذخیره می‌کند
4. نتیجه پیشرفت را در خط فرمان نمایش می‌دهد

## 📦 Dependencies

- **node-fetch** (v3.3.2): برای درخواست‌های HTTP

## 🔗 API مورد استفاده / API Used

- **Base URL**: `https://api.alquran.cloud/v1/`
- **Surah List**: `/surah` - لیست تمام سوره‌ها
- **Surah Text**: `/surah/{id}/ar` - متن عربی سوره

## 📝 فرمت داده‌ها / Data Format

### Surah Metadata
```json
{
  "number": 36,
  "name": "سُورَةُ يسٓ",
  "englishName": "Yaseen",
  "englishNameTranslation": "Ya-Seen",
  "numberOfAyahs": 83,
  "revelationType": "Meccan"
}
```

### Ayah (Verse) Format
```json
{
  "number": 1,
  "text": "يس",
  "surah": 36,
  "numberInSurah": 1,
  "juz": 23,
  "manzil": 7,
  "page": 440,
  "ruku": 1,
  "hizbQuarter": 4,
  "sajda": false
}
```

## 🛠️ ویژگی‌ها / Features

✅ دریافت خودکار تمام ۱۱۴ سوره  
✅ ذخیره‌سازی سازمان‌یافته در پوشه‌های مجزا  
✅ متادیتای کامل هر سوره  
✅ متن عربی اصلی  
✅ مدیریت خطاها و لاگ‌های شفاف  
✅ دریافت موازی برای بهبود کارایی  

## 💡 مثال استفاده / Example

```javascript
import { readFileSync } from 'fs';
import { join } from 'path';

// بارگذاری متادیتای سوره‌ها
const surahList = JSON.parse(
  readFileSync('./meta/surah_list.json', 'utf-8')
);

// بارگذاری متن سوره یاسین
const yaseen = JSON.parse(
  readFileSync('./surahs/036_yaseen/text_ar.json', 'utf-8')
);

console.log(`سوره: ${surahList[35].name}`);
console.log(`تعداد آیات: ${yaseen.length}`);
```

## 📊 آمار / Statistics

- **تعداد سوره‌ها**: 114
- **تعداد آیات**: 6,236
- **زبان‌های پشتیبانی شده**: عربی

## 🔄 در حال توسعه / In Development

- [ ] پشتیبانی برای ترجمه‌های مختلف
- [ ] فایل‌های صوتی (تیلاوت)
- [ ] معنی الفاظ (Tafseer)
- [ ] موتور جستجو
- [ ] API برای دسترسی داده‌ها

## 📄 لایسنس / License

ISC

## 👨‍💻 نویسنده / Author

**Mohammad Jamalzadeh** - [GitHub](https://github.com/ja-mo)

## 🤝 مشارکت / Contributing

درخواست‌های pull و پیشنهادها خوش‌آمد هستند!

## 📞 تماس / Contact

- GitHub: [@ja-mo](https://github.com/ja-mo)
- Issues: [GitHub Issues](https://github.com/ja-mo/duha/issues)

---

**توجه**: این پروژه برای مقاصد آموزشی و توسعه اپلیکیشن‌های قرآنی ایجاد شده است.

*Note: This project is created for educational purposes and development of Quranic applications.*
