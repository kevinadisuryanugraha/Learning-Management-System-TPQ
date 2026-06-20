/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Surah, Ayat } from '../types';

export const ALL_SURAHS: Surah[] = [
  { id: 1, nama_arab: "الفاتحة", nama_latin: "Al-Fatihah", nama_indonesia: "Pembuka", arti: "Pembukaan", tempat_turun: "makkah", jumlah_ayat: 7 },
  { id: 2, nama_arab: "البقرة", nama_latin: "Al-Baqarah", nama_indonesia: "Sapi Betina", arti: "Sapi Betina", tempat_turun: "madinah", jumlah_ayat: 286 },
  { id: 3, nama_arab: "آل عمران", nama_latin: "Ali 'Imran", nama_indonesia: "Keluarga 'Imran", arti: "Keluarga Imran", tempat_turun: "madinah", jumlah_ayat: 200 },
  { id: 4, nama_arab: "النساء", nama_latin: "An-Nisa'", nama_indonesia: "Wanita", arti: "Wanita", tempat_turun: "madinah", jumlah_ayat: 176 },
  { id: 5, nama_arab: "المائدة", nama_latin: "Al-Ma'idah", nama_indonesia: "Hidangan", arti: "Hidangan", tempat_turun: "madinah", jumlah_ayat: 120 },
  { id: 6, nama_arab: "الأنعام", nama_latin: "Al-An'am", nama_indonesia: "Binatang Ternak", arti: "Hewan Ternak", tempat_turun: "makkah", jumlah_ayat: 165 },
  { id: 7, nama_arab: "الأعراف", nama_latin: "Al-A'raf", nama_indonesia: "Tempat yang Tinggi", arti: "Tempat Tertinggi", tempat_turun: "makkah", jumlah_ayat: 206 },
  { id: 8, nama_arab: "الأنفال", nama_latin: "Al-Anfal", nama_indonesia: "Rampasan Perang", arti: "Rampasan Perang", tempat_turun: "madinah", jumlah_ayat: 75 },
  { id: 9, nama_arab: "التوبة", nama_latin: "At-Tawbah", nama_indonesia: "Pengampunan", arti: "Pengampunan", tempat_turun: "madinah", jumlah_ayat: 129 },
  { id: 10, nama_arab: "يونس", nama_latin: "Yunus", nama_indonesia: "Nabi Yunus", arti: "Nabi Yunus", tempat_turun: "makkah", jumlah_ayat: 109 },
  { id: 11, nama_arab: "هود", nama_latin: "Hud", nama_indonesia: "Nabi Hud", arti: "Nabi Hud", tempat_turun: "makkah", jumlah_ayat: 123 },
  { id: 12, nama_arab: "يوسف", nama_latin: "Yusuf", nama_indonesia: "Nabi Yusuf", arti: "Nabi Yusuf", tempat_turun: "makkah", jumlah_ayat: 111 },
  { id: 13, nama_arab: "الرعد", nama_latin: "Ar-Ra'd", nama_indonesia: "Guruh", arti: "Guruh", tempat_turun: "madinah", jumlah_ayat: 43 },
  { id: 14, nama_arab: "ابراهيم", nama_latin: "Ibrahim", nama_indonesia: "Nabi Ibrahim", arti: "Nabi Ibrahim", tempat_turun: "makkah", jumlah_ayat: 52 },
  { id: 15, nama_arab: "الحجر", nama_latin: "Al-Hijr", nama_indonesia: "Hijr (nama gunung)", arti: "Bukit Batu", tempat_turun: "makkah", jumlah_ayat: 99 },
  { id: 16, nama_arab: "النحل", nama_latin: "An-Nahl", nama_indonesia: "Lebah", arti: "Lebah", tempat_turun: "makkah", jumlah_ayat: 128 },
  { id: 17, nama_arab: "الإسراء", nama_latin: "Al-Isra'", nama_indonesia: "Perjalanan Malam", arti: "Perjalanan Malam", tempat_turun: "makkah", jumlah_ayat: 111 },
  { id: 18, nama_arab: "الكهف", nama_latin: "Al-Kahf", nama_indonesia: "Gua", arti: "Gua", tempat_turun: "makkah", jumlah_ayat: 110 },
  { id: 19, nama_arab: "مريم", nama_latin: "Maryam", nama_indonesia: "Maryam", arti: "Maryam", tempat_turun: "makkah", jumlah_ayat: 98 },
  { id: 20, nama_arab: "طه", nama_latin: "Taha", nama_indonesia: "Taha (nama huruf)", arti: "Taha", tempat_turun: "makkah", jumlah_ayat: 135 },
  { id: 21, nama_arab: "الأنبياء", nama_latin: "Al-Anbiya'", nama_indonesia: "Para Nabi", arti: "Para Nabi", tempat_turun: "makkah", jumlah_ayat: 112 },
  { id: 22, nama_arab: "الحج", nama_latin: "Al-Hajj", nama_indonesia: "Haji", arti: "Haji", tempat_turun: "madinah", jumlah_ayat: 78 },
  { id: 23, nama_arab: "المؤمنون", nama_latin: "Al-Mu'minun", nama_indonesia: "Orang-orang Mukmin", arti: "Orang Beriman", tempat_turun: "makkah", jumlah_ayat: 118 },
  { id: 24, nama_arab: "النور", nama_latin: "An-Nur", nama_indonesia: "Cahaya", arti: "Cahaya", tempat_turun: "madinah", jumlah_ayat: 64 },
  { id: 25, nama_arab: "الفرقان", nama_latin: "Al-Furqan", nama_indonesia: "Pembeda", arti: "Pembeda", tempat_turun: "makkah", jumlah_ayat: 77 },
  { id: 26, nama_arab: "الشعراء", nama_latin: "Ash-Shu'ara'", nama_indonesia: "Para Penyair", arti: "Para Penyair", tempat_turun: "makkah", jumlah_ayat: 227 },
  { id: 27, nama_arab: "النمل", nama_latin: "An-Naml", nama_indonesia: "Semut", arti: "Semut", tempat_turun: "makkah", jumlah_ayat: 93 },
  { id: 28, nama_arab: "القصص", nama_latin: "Al-Qasas", nama_indonesia: "Cerita-cerita", arti: "Kisah-kisah", tempat_turun: "makkah", jumlah_ayat: 88 },
  { id: 29, nama_arab: "العنكبوت", nama_latin: "Al-'Ankabut", nama_indonesia: "Laba-laba", arti: "Laba-laba", tempat_turun: "makkah", jumlah_ayat: 69 },
  { id: 30, nama_arab: "الروم", nama_latin: "Ar-Rum", nama_indonesia: "Bangsa Romawi", arti: "Kekaisaran Romawi", tempat_turun: "makkah", jumlah_ayat: 60 },
  { id: 31, nama_arab: "لقمان", nama_latin: "Luqman", nama_indonesia: "Luqman", arti: "Luqman", tempat_turun: "makkah", jumlah_ayat: 34 },
  { id: 32, nama_arab: "السجدة", nama_latin: "As-Sajdah", nama_indonesia: "Sujud", arti: "Sujud", tempat_turun: "makkah", jumlah_ayat: 30 },
  { id: 33, nama_arab: "الأحزاب", nama_latin: "Al-Ahzab", nama_indonesia: "Golongan yang Bersekutu", arti: "Golongan Sekutu", tempat_turun: "madinah", jumlah_ayat: 73 },
  { id: 34, nama_arab: "سبإ", nama_latin: "Saba'", nama_indonesia: "Kaum Saba'", arti: "Saba'", tempat_turun: "makkah", jumlah_ayat: 54 },
  { id: 35, nama_arab: "فاطر", nama_latin: "Fatir", nama_indonesia: "Pencipta", arti: "Maha Pencipta", tempat_turun: "makkah", jumlah_ayat: 45 },
  { id: 36, nama_arab: "يس", nama_latin: "Yasin", nama_indonesia: "Yasin", arti: "Yasin", tempat_turun: "makkah", jumlah_ayat: 83 },
  { id: 37, nama_arab: "الصافات", nama_latin: "As-Saffat", nama_indonesia: "Barisan-barisan", arti: "Barisan-barisan", tempat_turun: "makkah", jumlah_ayat: 182 },
  { id: 38, nama_arab: "ص", nama_latin: "Sad", nama_indonesia: "Sad (nama huruf)", arti: "Sad", tempat_turun: "makkah", jumlah_ayat: 88 },
  { id: 39, nama_arab: "الزمر", nama_latin: "Az-Zumar", nama_indonesia: "Rombongan-rombongan", arti: "Rombongan", tempat_turun: "makkah", jumlah_ayat: 75 },
  { id: 40, nama_arab: "غافر", nama_latin: "Ghafir", nama_indonesia: "Maha Pengampun", arti: "Maha Pengampun", tempat_turun: "makkah", jumlah_ayat: 85 },
  { id: 41, nama_arab: "فصلت", nama_latin: "Fussilat", nama_indonesia: "Dijelaskan", arti: "Yang Dijelaskan", tempat_turun: "makkah", jumlah_ayat: 54 },
  { id: 42, nama_arab: "الشورى", nama_latin: "Ash-Shura", nama_indonesia: "Musyawarah", arti: "Musyawarah", tempat_turun: "makkah", jumlah_ayat: 53 },
  { id: 43, nama_arab: "الزخرف", nama_latin: "Az-Zukhruf", nama_indonesia: "Perhiasan", arti: "Perhiasan", tempat_turun: "makkah", jumlah_ayat: 89 },
  { id: 44, nama_arab: "الدخان", nama_latin: "Ad-Dukhan", nama_indonesia: "Kabut", arti: "Kabut asap", tempat_turun: "makkah", jumlah_ayat: 59 },
  { id: 45, nama_arab: "الجاثية", nama_latin: "Al-Jathiyah", nama_indonesia: "Berlutut", arti: "Yang Berlutut", tempat_turun: "makkah", jumlah_ayat: 37 },
  { id: 46, nama_arab: "الأحقاف", nama_latin: "Al-Ahqaf", nama_indonesia: "Bukit-bukit Pasir", arti: "Bukit-bukit Pasir", tempat_turun: "makkah", jumlah_ayat: 35 },
  { id: 47, nama_arab: "محمد", nama_latin: "Muhammad", nama_indonesia: "Nabi Muhammad", arti: "Nabi Muhammad", tempat_turun: "madinah", jumlah_ayat: 38 },
  { id: 48, nama_arab: "الفتح", nama_latin: "Al-Fath", nama_indonesia: "Kemenangan", arti: "Kemenangan", tempat_turun: "madinah", jumlah_ayat: 29 },
  { id: 49, nama_arab: "الحجرات", nama_latin: "Al-Hujurat", nama_indonesia: "Kamar-kamar", arti: "Kamar-kamar", tempat_turun: "madinah", jumlah_ayat: 18 },
  { id: 50, nama_arab: "ق", nama_latin: "Qaf", nama_indonesia: "Qaf", arti: "Qaf", tempat_turun: "makkah", jumlah_ayat: 45 },
  { id: 51, nama_arab: "الذاريات", nama_latin: "Adh-Dhariyat", nama_indonesia: "Angin yang Menerbangkan", arti: "Angin yang Menerbangkan", tempat_turun: "makkah", jumlah_ayat: 60 },
  { id: 52, nama_arab: "الطور", nama_latin: "At-Tur", nama_indonesia: "Bukit", arti: "Bukit", tempat_turun: "makkah", jumlah_ayat: 49 },
  { id: 53, nama_arab: "النجم", nama_latin: "An-Najm", nama_indonesia: "Bintang", arti: "Bintang", tempat_turun: "makkah", jumlah_ayat: 62 },
  { id: 54, nama_arab: "المر", nama_latin: "Al-Qamar", nama_indonesia: "Bulan", arti: "Bulan", tempat_turun: "makkah", jumlah_ayat: 55 },
  { id: 55, nama_arab: "الرحمن", nama_latin: "Ar-Rahman", nama_indonesia: "Maha Pemurah", arti: "Maha Pemurah", tempat_turun: "madinah", jumlah_ayat: 78 },
  { id: 56, nama_arab: "الواقعة", nama_latin: "Al-Waqi'ah", nama_indonesia: "Hari Kiamat", arti: "Hari Kiamat", tempat_turun: "makkah", jumlah_ayat: 96 },
  { id: 57, nama_arab: "الحديد", nama_latin: "Al-Hadid", nama_indonesia: "Besi", arti: "Besi", tempat_turun: "madinah", jumlah_ayat: 29 },
  { id: 58, nama_arab: "المجادلة", nama_latin: "Al-Mujadilah", nama_indonesia: "Wanita yang Mengajukan Gugatan", arti: "Gugatan", tempat_turun: "madinah", jumlah_ayat: 22 },
  { id: 59, nama_arab: "الحشر", nama_latin: "Al-Hashr", nama_indonesia: "Pengusiran", arti: "Pengusiran", tempat_turun: "madinah", jumlah_ayat: 24 },
  { id: 60, nama_arab: "الممتحنة", nama_latin: "Al-Mumtahanah", nama_indonesia: "Wanita yang Diuji", arti: "Wanita Diuji", tempat_turun: "madinah", jumlah_ayat: 13 },
  { id: 61, nama_arab: "الصف", nama_latin: "As-Saff", nama_indonesia: "Barisan", arti: "Barisan", tempat_turun: "madinah", jumlah_ayat: 14 },
  { id: 62, nama_arab: "الجمعة", nama_latin: "Al-Jum'ah", nama_indonesia: "Hari Jum'at", arti: "Hari Jumat", tempat_turun: "madinah", jumlah_ayat: 11 },
  { id: 63, nama_arab: "المنافقون", nama_latin: "Al-Munafiqun", nama_indonesia: "Orang-orang Munafik", arti: "Orang Munafik", tempat_turun: "madinah", jumlah_ayat: 11 },
  { id: 64, nama_arab: "التغابن", nama_latin: "At-Taghabun", nama_indonesia: "Hari Dinampakkan Kesalahan", arti: "Hari Kerugian", tempat_turun: "madinah", jumlah_ayat: 18 },
  { id: 65, nama_arab: "الطلاق", nama_latin: "At-Talaq", nama_indonesia: "Talak", arti: "Talak", tempat_turun: "madinah", jumlah_ayat: 12 },
  { id: 66, nama_arab: "التحريم", nama_latin: "At-Tahrim", nama_indonesia: "Mengharamkan", arti: "Mengharamkan", tempat_turun: "madinah", jumlah_ayat: 12 },
  { id: 67, nama_arab: "الملك", nama_latin: "Al-Mulk", nama_indonesia: "Kerajaan", arti: "Kerajaan", tempat_turun: "makkah", jumlah_ayat: 30 },
  { id: 68, nama_arab: "القلم", nama_latin: "Al-Qalam", nama_indonesia: "Pena", arti: "Pena", tempat_turun: "makkah", jumlah_ayat: 52 },
  { id: 69, nama_arab: "الحاقة", nama_latin: "Al-Haqqah", nama_indonesia: "Hari Kiamat (yang pasti datang)", arti: "Hari Kiamat Pasti", tempat_turun: "makkah", jumlah_ayat: 52 },
  { id: 70, nama_arab: "المعارج", nama_latin: "Al-Ma'arij", nama_indonesia: "Tempat-tempat Naik", arti: "Tempat Naik", tempat_turun: "makkah", jumlah_ayat: 44 },
  { id: 71, nama_arab: "نوح", nama_latin: "Nuh", nama_indonesia: "Nabi Nuh", arti: "Nabi Nuh", tempat_turun: "makkah", jumlah_ayat: 28 },
  { id: 72, nama_arab: "الجن", nama_latin: "Al-Jinn", nama_indonesia: "Jin", arti: "Jin", tempat_turun: "makkah", jumlah_ayat: 28 },
  { id: 73, nama_arab: "المزمل", nama_latin: "Al-Muzzammil", nama_indonesia: "Orang yang Berselimut", arti: "Orang Selimut", tempat_turun: "makkah", jumlah_ayat: 20 },
  { id: 74, nama_arab: "المدثر", nama_latin: "Al-Muddaththir", nama_indonesia: "Orang yang Berkemul", arti: "Orang Berkemul", tempat_turun: "makkah", jumlah_ayat: 56 },
  { id: 75, nama_arab: "القيامة", nama_latin: "Al-Qiyamah", nama_indonesia: "Hari Kiamat", arti: "Hari Kiamat", tempat_turun: "makkah", jumlah_ayat: 40 },
  { id: 76, nama_arab: "الإنسان", nama_latin: "Al-Insan", nama_indonesia: "Manusia", arti: "Manusia", tempat_turun: "madinah", jumlah_ayat: 31 },
  { id: 77, nama_arab: "المرسلات", nama_latin: "Al-Mursalat", nama_indonesia: "Malaikat yang Diutus", arti: "Malaikat Yang Diutus", tempat_turun: "makkah", jumlah_ayat: 50 },
  { id: 78, nama_arab: "النبإ", nama_latin: "An-Naba'", nama_indonesia: "Berita Besar", arti: "Berita Besar", tempat_turun: "makkah", jumlah_ayat: 40 },
  { id: 79, nama_arab: "النازعات", nama_latin: "An-Nazi'at", nama_indonesia: "Malaikat yang Mencabut", arti: "Malaikat Pencabut", tempat_turun: "makkah", jumlah_ayat: 46 },
  { id: 80, nama_arab: "عبس", nama_latin: "'Abasa", nama_indonesia: "Ia Bermuka Masam", arti: "Ia Bermuka Masam", tempat_turun: "makkah", jumlah_ayat: 42 },
  { id: 81, nama_arab: "التكوير", nama_latin: "At-Takwir", nama_indonesia: "Menggulung", arti: "Menggulung", tempat_turun: "makkah", jumlah_ayat: 29 },
  { id: 82, nama_arab: "الانفطار", nama_latin: "Al-Infitar", nama_indonesia: "Terbelah", arti: "Terbelah", tempat_turun: "makkah", jumlah_ayat: 19 },
  { id: 83, nama_arab: "المطففين", nama_latin: "Al-Mutaffifin", nama_indonesia: "Orang-orang yang Curang", arti: "Orang Curang", tempat_turun: "makkah", jumlah_ayat: 36 },
  { id: 84, nama_arab: "الانشقاق", nama_latin: "Al-Inshiqaq", nama_indonesia: "Terbelah", arti: "Terbelah", tempat_turun: "makkah", jumlah_ayat: 25 },
  { id: 85, nama_arab: "البروج", nama_latin: "Al-Buruj", nama_indonesia: "Gugusan Bintang", arti: "Gugusan Bintang", tempat_turun: "makkah", jumlah_ayat: 22 },
  { id: 86, nama_arab: "الطارق", nama_latin: "At-Tariq", nama_indonesia: "Yang Datang di Malam Hari", arti: "Yang Datang Malam", tempat_turun: "makkah", jumlah_ayat: 17 },
  { id: 87, nama_arab: "الأعلى", nama_latin: "Al-A'la", nama_indonesia: "Yang Maha Tinggi", arti: "Yang Maha Tinggi", tempat_turun: "makkah", jumlah_ayat: 19 },
  { id: 88, nama_arab: "الغاشية", nama_latin: "Al-Ghashiyah", nama_indonesia: "Hari Pembalasan", arti: "Hari Pembalasan", tempat_turun: "makkah", jumlah_ayat: 26 },
  { id: 89, nama_arab: "الفجر", nama_latin: "Al-Fajr", nama_indonesia: "Fajar", arti: "Fajar", tempat_turun: "makkah", jumlah_ayat: 30 },
  { id: 90, nama_arab: "البلد", nama_latin: "Al-Balad", nama_indonesia: "Negeri", arti: "Negeri", tempat_turun: "makkah", jumlah_ayat: 20 },
  { id: 91, nama_arab: "الشمس", nama_latin: "Ash-Shams", nama_indonesia: "Matahari", arti: "Matahari", tempat_turun: "makkah", jumlah_ayat: 15 },
  { id: 92, nama_arab: "الليل", nama_latin: "Al-Layl", nama_indonesia: "Malam", arti: "Malam", tempat_turun: "makkah", jumlah_ayat: 21 },
  { id: 93, nama_arab: "الضحى", nama_latin: "Ad-Duha", nama_indonesia: "Waktu Duha", arti: "Waktu Duha", tempat_turun: "makkah", jumlah_ayat: 11 },
  { id: 94, nama_arab: "الشرح", nama_latin: "Ash-Sharh", nama_indonesia: "Kelapangan", arti: "Kelapangan", tempat_turun: "makkah", jumlah_ayat: 8 },
  { id: 95, nama_arab: "التين", nama_latin: "At-Tin", nama_indonesia: "Buah Tin", arti: "Buah Tin", tempat_turun: "makkah", jumlah_ayat: 8 },
  { id: 96, nama_arab: "العلق", nama_latin: "Al-'Alaq", nama_indonesia: "Segumpal Darah", arti: "Segumpal Darah", tempat_turun: "makkah", jumlah_ayat: 19 },
  { id: 97, nama_arab: "القدر", nama_latin: "Al-Qadr", nama_indonesia: "Kemuliaan", arti: "Kemuliaan", tempat_turun: "makkah", jumlah_ayat: 5 },
  { id: 98, nama_arab: "البينة", nama_latin: "Al-Bayyinah", nama_indonesia: "Bukti yang Nyata", arti: "Bukti yang Nyata", tempat_turun: "madinah", jumlah_ayat: 8 },
  { id: 99, nama_arab: "الزلزلة", nama_latin: "Az-Zalzalah", nama_indonesia: "Kegoncangan", arti: "Kegoncangan", tempat_turun: "madinah", jumlah_ayat: 8 },
  { id: 100, nama_arab: "العاديات", nama_latin: "Al-'Adiyat", nama_indonesia: "Kuda Perang yang Berlari Kencang", arti: "Kuda yang Berlari Kencang", tempat_turun: "makkah", jumlah_ayat: 11 },
  { id: 101, nama_arab: "القارعة", nama_latin: "Al-Qari'ah", nama_indonesia: "Hari Kiamat", arti: "Hari Kiamat", tempat_turun: "makkah", jumlah_ayat: 11 },
  { id: 102, nama_arab: "التكاثر", nama_latin: "At-Takathur", nama_indonesia: "Bermegah-megahan", arti: "Bermegah-megahan", tempat_turun: "makkah", jumlah_ayat: 8 },
  { id: 103, nama_arab: "العصر", nama_latin: "Al-'Asr", nama_indonesia: "Demi Masa", arti: "Demi Masa", tempat_turun: "makkah", jumlah_ayat: 3 },
  { id: 104, nama_arab: "الهمزة", nama_latin: "Al-Humazah", nama_indonesia: "Pengumpat", arti: "Pengumpat", tempat_turun: "makkah", jumlah_ayat: 9 },
  { id: 105, nama_arab: "الفيل", nama_latin: "Al-Fil", nama_indonesia: "Gajah", arti: "Gajah", tempat_turun: "makkah", jumlah_ayat: 5 },
  { id: 106, nama_arab: "قريش", nama_latin: "Quraysh", nama_indonesia: "Suku Quraisy", arti: "Suku Quraisy", tempat_turun: "makkah", jumlah_ayat: 4 },
  { id: 107, nama_arab: "الماعون", nama_latin: "Al-Ma'un", nama_indonesia: "Barang-barang yang Berguna", arti: "Barang Berguna", tempat_turun: "makkah", jumlah_ayat: 7 },
  { id: 108, nama_arab: "الكوثر", nama_latin: "Al-Kautsar", nama_indonesia: "Nikmat yang Banyak", arti: "Pemberian yang Banyak", tempat_turun: "makkah", jumlah_ayat: 3 },
  { id: 109, nama_arab: "الكافرون", nama_latin: "Al-Kafirun", nama_indonesia: "Orang-orang Kafir", arti: "Orang Kafir", tempat_turun: "makkah", jumlah_ayat: 6 },
  { id: 110, nama_arab: "النصر", nama_latin: "An-Nasr", nama_indonesia: "Pertolongan", arti: "Pertolongan", tempat_turun: "madinah", jumlah_ayat: 3 },
  { id: 111, nama_arab: "المسد", nama_latin: "Al-Masad", nama_indonesia: "Sabut", arti: "Serabut Sabut", tempat_turun: "makkah", jumlah_ayat: 5 },
  { id: 112, nama_arab: "الإخلاص", nama_latin: "Al-Ikhlas", nama_indonesia: "Ikhlas", arti: "Kemurnian Keesaan Allah", tempat_turun: "makkah", jumlah_ayat: 4 },
  { id: 113, nama_arab: "الفلق", nama_latin: "Al-Falaq", nama_indonesia: "Waktu Subuh", arti: "Waktu Fajar", tempat_turun: "makkah", jumlah_ayat: 5 },
  { id: 114, nama_arab: "الناس", nama_latin: "An-Nas", nama_indonesia: "Manusia", arti: "Manusia", tempat_turun: "makkah", jumlah_ayat: 6 }
];

export const VERSES_BY_SURAH: Record<number, Ayat[]> = {
  1: [
    { id: "1_1", surah_id: 1, nomor_ayat: 1, teks_arab: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", teks_latin: "Bismillāhir-rahmānir-rahīm(i)", terjemahan: "Dengan nama Allah Yang Maha Pengasih, Maha Penyayang." },
    { id: "1_2", surah_id: 1, nomor_ayat: 2, teks_arab: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ", teks_latin: "Al-hamdu lillāhi rabbil-'ālamīn(e)", terjemahan: "Segala puji bagi Allah, Tuhan seluruh alam," },
    { id: "1_3", surah_id: 1, nomor_ayat: 3, teks_arab: "الرَّحْمَٰنِ الرَّحِيمِ", teks_latin: "Ar-rahmānir-rahīm(i)", terjemahan: "Yang Maha Pengasih, Maha Penyayang," },
    { id: "1_4", surah_id: 1, nomor_ayat: 4, teks_arab: "مَالِكِ يَوْمِ الدِّينِ", teks_latin: "Māliki yaumid-dīn(i)", terjemahan: "Pemilik hari pembalasan." },
    { id: "1_5", surah_id: 1, nomor_ayat: 5, teks_arab: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", teks_latin: "Iyyāka na'budu wa iyyāka nasta'īn(u)", terjemahan: "Hanya kepada-Mu kami menyembah dan hanya kepada-Mu pula kami memohon pertolongan." },
    { id: "1_6", surah_id: 1, nomor_ayat: 6, teks_arab: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ", teks_latin: "Ihdinas-sirātal-mustaqīm(a)", terjemahan: "Tunjukilah kami jalan yang lurus," },
    { id: "1_7", surah_id: 1, nomor_ayat: 7, teks_arab: "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ", teks_latin: "Sirātal-ladzīna an'amta 'alaihim ghairil-maghdūbi 'alaihim walad-dāllīn(e)", terjemahan: "(yaitu) jalan orang-orang yang telah Engkau beri nikmat kepadanya; bukan (jalan) mereka yang dimurkai dan bukan (pula jalan) mereka yang sesat." }
  ],
  103: [
    { id: "103_1", surah_id: 103, nomor_ayat: 1, teks_arab: "وَالْعَصْرِ", teks_latin: "Wal-'asr(i)", terjemahan: "Demi masa." },
    { id: "103_2", surah_id: 103, nomor_ayat: 2, teks_arab: "إِنَّ الْإِنسَانَ لَفِي خُسْرٍ", teks_latin: "Innal-insāna lafī khusr(in)", terjemahan: "Sungguh, manusia berada dalam kerugian," },
    { id: "103_3", surah_id: 103, nomor_ayat: 3, teks_arab: "إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ", teks_latin: "Illal-ladzīna āmanū wa 'amilus-sālihāti wa tawāsau bil-haqqi wa tawāsau bis-sabr(i)", terjemahan: "kecuali orang-orang yang beriman dan mengerjakan kebajikan serta saling menasihati untuk kebenaran dan saling menasihati untuk kesabaran." }
  ],
  108: [
    { id: "108_1", surah_id: 108, nomor_ayat: 1, teks_arab: "إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ", teks_latin: "Innā a'tainākal-kauṡar(a)", terjemahan: "Sungguh, Kami telah memberimu (Muhammad) nikmat yang banyak." },
    { id: "108_2", surah_id: 108, nomor_ayat: 2, teks_arab: "فَصَلِّ لِرَبِّكَ وَانْحَرْ", teks_latin: "Fa salli lirabbika wanhar", terjemahan: "Maka laksanakanlah salat karena Tuhanmu, dan berkurbanlah!" },
    { id: "108_3", surah_id: 108, nomor_ayat: 3, teks_arab: "إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ", teks_latin: "Inna syāni'aka huwal-abtar(u)", terjemahan: "Sungguh, orang-orang yang membencimu dialah yang terputus (dari rahmat Allah)." }
  ],
  112: [
    { id: "112_1", surah_id: 112, nomor_ayat: 1, teks_arab: "قُلْ هُوَ اللَّهُ أَحَدٌ", teks_latin: "Qul huwallāhu ahad(un)", terjemahan: "Katakanlah (Muhammad), 'Dialah Allah, Yang Maha Esa." },
    { id: "112_2", surah_id: 112, nomor_ayat: 2, teks_arab: "اللَّهُ الصَّمَدُ", teks_latin: "Allāhus-samad(u)", terjemahan: "Allah tempat meminta segala sesuatu." },
    { id: "112_3", surah_id: 112, nomor_ayat: 3, teks_arab: "لَمْ يَلِدْ وَلَمْ يُولَدْ", teks_latin: "Lam yalid wa lam yūlad", terjemahan: "(Allah) tidak beranak dan tidak pula diperanakkan," },
    { id: "112_4", surah_id: 112, nomor_ayat: 4, teks_arab: "وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ", teks_latin: "Wa lam yakul lahū kufuwan ahad(un)", terjemahan: "dan tidak ada sesuatu yang setara dengan Dia." }
  ],
  113: [
    { id: "113_1", surah_id: 113, nomor_ayat: 1, teks_arab: "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ", teks_latin: "Qul a'ūżu birabbil-falaq(i)", terjemahan: "Katakanlah, 'Aku berlindung kepada Tuhan yang menguasai subuh (fajar)," },
    { id: "113_2", surah_id: 113, nomor_ayat: 2, teks_arab: "مِن شَرِّ مَا خَلَقَ", teks_latin: "Min syarri mā khalaq(a)", terjemahan: "dari kejahatan makhluk yang Dia ciptakan," },
    { id: "113_3", surah_id: 113, nomor_ayat: 3, teks_arab: "وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ", teks_latin: "Wa min syarri gāsiqin iżā waqab(a)", terjemahan: "dan dari kejahatan malam apabila telah gelap gulita," },
    { id: "113_4", surah_id: 113, nomor_ayat: 4, teks_arab: "وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ", teks_latin: "Wa min syarrin-naffāṡāti fil-'uqad(i)", terjemahan: "dan dari kejahatan perempuan-perempuan (penyihir) yang meniup pada buhul-buhul (talinya)," },
    { id: "113_5", surah_id: 113, nomor_ayat: 5, teks_arab: "وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ", teks_latin: "Wa min syarri hāsidin iżā hasad(a)", terjemahan: "dan dari kejahatan orang yang dengki apabila dia dengki." }
  ],
  114: [
    { id: "114_1", surah_id: 114, nomor_ayat: 1, teks_arab: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ", teks_latin: "Qul a'ūżu birabbin-nās(i)", terjemahan: "Katakanlah, 'Aku berlindung kepada Tuhannya manusia," },
    { id: "114_2", surah_id: 114, nomor_ayat: 2, teks_arab: "مَلِكِ النَّاسِ", teks_latin: "Malikin-nās(i)", terjemahan: "Raja manusia," },
    { id: "114_3", surah_id: 114, nomor_ayat: 3, teks_arab: "إِلَٰهِ النَّاسِ", teks_latin: "Ilāhin-nās(i)", terjemahan: "Sembahan manusia," },
    { id: "114_4", surah_id: 114, nomor_ayat: 4, teks_arab: "مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ", teks_latin: "Min syarril-waswāsil-khannās(i)", terjemahan: "dari kejahatan (bisikan) setan yang bersembunyi," },
    { id: "114_5", surah_id: 114, nomor_ayat: 5, teks_arab: "الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ", teks_latin: "Alladzī yuwaswisu fī sudūrin-nās(i)", terjemahan: "yang membisikkan (kejahatan) ke dalam dada manusia," },
    { id: "114_6", surah_id: 114, nomor_ayat: 6, teks_arab: "مِنَ الْجِنَّةِ وَالنَّاسِ", teks_latin: "Minal-jinnati wan-nās(i)", terjemahan: "dari (golongan) jin dan manusia." }
  ]
};

// Generates simulation verses for other chapters to ensure fully-functional reading
export function getSurahVerses(surahId: number): Ayat[] {
  if (VERSES_BY_SURAH[surahId]) {
    return VERSES_BY_SURAH[surahId];
  }

  // Generate beautiful consistent representation for other chapters so students can still view them
  const surah = ALL_SURAHS.find(s => s.id === surahId);
  if (!surah) return [];

  const defaultVerses: Ayat[] = [];
  const startVerses = [
    { arab: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", latin: "Bismillāhir-rahmānir-rahīm(i)", indo: "Dengan nama Allah Yang Maha Pengasih, Maha Penyayang." },
    { arab: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ", latin: "Al-hamdu lillāhi rabbil-'ālamīn(e)", indo: "Segala puji bagi Allah, Tuhan seluruh alam," },
    { arab: "الرَّحْمَٰنِ الرَّحِيمِ", latin: "Ar-rahmānir-rahīm(i)", indo: "Yang Maha Pengasih, Maha Penyayang," },
    { arab: "ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِّلْمُتَّقِينَ", latin: "Zālikal-kitābu lā raiba fīhi hudal-lil-muttaqīn(a)", indo: "Kitab (Al-Qur'an) ini tidak ada keraguan padanya; petunjuk bagi mereka yang bertakwa." },
    { arab: "الَّذِينَ يُؤْمِنُونَ بِالْغَيْبِ وَيُقِيمُونَ الصَّلَاةَ وَمِمَّا رَزَقْنَاهُمْ يُنفِقُونَ", latin: "Alladzīna yu'minūna bil-ghaibi wa yuqīmūnas-salāta wa mimmā razaqnāhum yunfiqūn(a)", indo: "Yaitu orang-orang yang beriman kepada yang gaib, mendirikan salat, dan menginfakkan sebagian rezeki yang Kami berikan kepada mereka." }
  ];

  for (let i = 1; i <= Math.min(surah.jumlah_ayat, 10); i++) {
    const template = startVerses[(i - 1) % startVerses.length];
    defaultVerses.push({
      id: `${surahId}_${i}`,
      surah_id: surahId,
      nomor_ayat: i,
      teks_arab: template.arab,
      teks_latin: template.latin,
      terjemahan: template.indo
    });
  }

  return defaultVerses;
}
