import fetch from 'node-fetch';
import { existsSync, mkdirSync, writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

const META_DIR = join(__dirname, '../meta');
const SURAHS_DIR = join(__dirname, '../surahs');

// دریافت لیست سوره‌ها و ذخیره‌سازی متادیتا
async function fetchSurahList() {
  try {
    const res = await fetch('https://api.alquran.cloud/v1/surah');
    const data = await res.json();
    if (!existsSync(META_DIR)) mkdirSync(META_DIR, { recursive: true });
    writeFileSync(join(META_DIR, 'surah_list.json'), JSON.stringify(data.data, null, 2));
    return data.data;
  } catch (err) {
    console.error('خطا در دریافت لیست سوره‌ها:', err);
    return [];
  }
}

// ساخت نام پوشه برای هر سوره (مثلاً 001_al-fatihah)
function surahFolderName(surah) {
  const id = String(surah.number).padStart(3, '0');
  const slug = surah.englishName.replace(/\s+/g, '-').toLowerCase();
  return `${id}_${slug}`;
}

// دریافت متن عربی هر سوره و ذخیره‌سازی در فولدر مربوطه
async function fetchSurahText(surah) {
  const folder = join(SURAHS_DIR, surahFolderName(surah));
  if (!existsSync(folder)) mkdirSync(folder, { recursive: true });
  try {
    const res = await fetch(`https://api.alquran.cloud/v1/surah/${surah.number}/ar`);
    const data = await res.json();
    writeFileSync(join(folder, 'text_ar.json'), JSON.stringify(data.data.ayahs, null, 2));
    console.log(`✅ ذخیره شد: ${folder}/text_ar.json`);
  } catch (err) {
    console.error(`❌ خطا در دریافت متن سوره ${surah.englishName}:`, err);
  }
}

// اجرای کل فرایند دریافت و ذخیره‌سازی
async function main() {
  const surahs = await fetchSurahList();
  if (surahs.length === 0) return;
  // دانلود همه سوره‌ها به شکل موازی
  await Promise.all(surahs.map(fetchSurahText));
  console.log('🎉 تمام سوره‌ها ذخیره شدند.');
}

main();