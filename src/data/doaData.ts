/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Doa } from '../types';

export const INITIAL_DOAS: Doa[] = [
  {
    id: "doa_1",
    judul: "Doa Sebelum Makan",
    teks_arab: "اللَّهُمَّ بَارِكْ لَنَا فِيمَا رَزَقْتَنَا وَقِنَا عَذَابَ النَّارِ",
    transliterasi: "Allahumma barik lana fima razaqtana waqina 'adzaban-nar",
    terjemahan: "Ya Allah, berkahilah kami atas apa yang Engkau rezekikan kepada kami dan jagalah kami dari siksa api neraka.",
    kategori: "Harian",
    is_active: true,
    urutan: 1
  },
  {
    id: "doa_2",
    judul: "Doa Sesudah Makan",
    teks_arab: "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ",
    transliterasi: "Alhamdu lillahil-ladzi ath'amana wa saqana wa ja'alana muslimin",
    terjemahan: "Segala puji bagi Allah yang telah memberi kami makan dan minum, serta menjadikan kami muslim.",
    kategori: "Harian",
    is_active: true,
    urutan: 2
  },
  {
    id: "doa_3",
    judul: "Doa Sebelum Tidur",
    teks_arab: "بِاسْمِكَ اللَّهُمَّ أَحْيَا وَبِاسْمِكَ أَمُوتُ",
    transliterasi: "Bismika-llahumma ahya wa bismika amut",
    terjemahan: "Dengan nama-Mu ya Allah aku hidup, dan dengan nama-Mu aku mati.",
    kategori: "Harian",
    is_active: true,
    urutan: 3
  },
  {
    id: "doa_4",
    judul: "Doa Bangun Tidur",
    teks_arab: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ",
    transliterasi: "Alhamdu lillahil-ladzi ahyana ba'da ma amatana wa ilaihin-nusyur",
    terjemahan: "Segala puji bagi Allah yang menghidupkan kami kembali setelah mematikan kami dan kepada-Nya kami kembali.",
    kategori: "Harian",
    is_active: true,
    urutan: 4
  },
  {
    id: "doa_5",
    judul: "Doa Sebelum Belajar",
    teks_arab: "رَبِّ زِدْنِي عِلْمًا وَارْزُقْنِي فَهْمًا",
    transliterasi: "Rabbi zidni 'ilman warzuqni fahman",
    terjemahan: "Ya Tuhanku, tambahkanlah kepadaku ilmu dan berilah aku karunia untuk memahaminya.",
    kategori: "Belajar",
    is_active: true,
    urutan: 5
  },
  {
    id: "doa_6",
    judul: "Doa untuk Kedua Orang Tua",
    teks_arab: "رَّبِّ اغْفِرْ لِي وَلِوَالِدَيَّ وَارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا",
    transliterasi: "Rabbighfir li waliwalidayya warhamhuma kama rabbayani shaghira",
    terjemahan: "Ya Tuhanku, ampunilah dosaku dan dosa kedua orang tuaku, dan sayangilah mereka sebagaimana mereka mendidikku di waktu kecil.",
    kategori: "Belajar",
    is_active: true,
    urutan: 6
  },
  {
    id: "doa_7",
    judul: "Doa Kebaikan Dunia Akhirat (Sapu Jagat)",
    teks_arab: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
    transliterasi: "Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan waqina 'adzaban-nar",
    terjemahan: "Ya Tuhan kami, berilah kami kebaikan di dunia dan kebaikan di akhirat, dan lindungilah kami dari azab neraka.",
    kategori: "Keselamatan",
    is_active: true,
    urutan: 7
  },
  {
    id: "doa_8",
    judul: "Doa Masuk Kamar Mandi",
    teks_arab: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ",
    transliterasi: "Allahumma inni a'udzu bika minal khubutsi wal khaba'its",
    terjemahan: "Ya Allah, sesungguhnya aku berlindung kepada-Mu dari godaan setan laki-laki dan setan perempuan.",
    kategori: "Harian",
    is_active: true,
    urutan: 8
  },
  {
    id: "doa_9",
    judul: "Doa Keluar Kamar Mandi",
    teks_arab: "غُفْرَانَكَ الْحَمْدُ لِلَّهِ الَّذِي أَذْهَبَ عَنِّي الْأَذَى وَعَافَانِي",
    transliterasi: "Ghufranaka alhamdu lillahil-ladzi adz-haba 'annil-adza wa 'afani",
    terjemahan: "Dengan mengharap ampunan-Mu, segala puji bagi Allah yang telah menghilangkan karat kotoran/penyakit dari badanku dan menjaga kesehatanku.",
    kategori: "Harian",
    is_active: true,
    urutan: 9
  },
  {
    id: "doa_10",
    judul: "Doa Masuk Masjid",
    teks_arab: "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
    transliterasi: "Allahummaf-tah li abwaba rahmatik",
    terjemahan: "Ya Allah, bukakanlah bagiku pintu-pintu rahmat-Mu.",
    kategori: "Harian",
    is_active: true,
    urutan: 10
  }
];
