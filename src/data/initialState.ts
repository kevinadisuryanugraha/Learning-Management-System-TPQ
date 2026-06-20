/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Admin, 
  Level, 
  User, 
  Absensi, 
  PenilaianBaca, 
  PenilaianHafalan, 
  PenilaianTulis, 
  PenilaianPraktik,
  CeritaKisah,
  PanduanPraktik,
  Pengumuman,
  UserLevelHistory,
  TPQDatabase
} from '../types';

import { INITIAL_DOAS } from './doaData';
import { INITIAL_HADISTS } from './hadistData';

export const INITIAL_LEVELS: Level[] = [
  { id: "level_1", nama: "Pra-Iqra", urutan: 1, deskripsi: "Mengenal huruf hijaiyah tunggal dan harakat sederhana (fathah)." },
  { id: "level_2", nama: "Iqra 1", urutan: 2, deskripsi: "Membaca kata bersambung harakat fathah secara fasih dan tajwid dasar." },
  { id: "level_3", nama: "Iqra 2", urutan: 3, deskripsi: "Mengenal huruf sambung, mad thabi'i, dan harakat kasrah serta dhummah." },
  { id: "level_4", nama: "Iqra 3", urutan: 4, deskripsi: "Membaca sukun, tasydid, dan tanwin secara lancar." },
  { id: "level_5", nama: "Iqra 4", urutan: 5, deskripsi: "Membaca qalqalah, ikhfa', idgham, dan aturan wakaf dasar." },
  { id: "level_6", nama: "Iqra 5", urutan: 6, deskripsi: "Membaca mad wajib muttasil, mad jaiz munfasil, Ghunnah, dan tanda wakaf lengkap." },
  { id: "level_7", nama: "Iqra 6", urutan: 7, deskripsi: "Latihan intensif makharijul huruf, ketukan tajwid, dan persiapan masuk Al-Qur'an." },
  { id: "level_8", nama: "Al-Qur'an", urutan: 8, deskripsi: "Membaca Mushaf Al-Qur'an secara tartil, fasih, dan memahami kaidah-kaidah Tajwid tingkat lanjut." }
];

export const INITIAL_ADMINS: Admin[] = [
  {
    id: "admin_super",
    nama: "Ustadz H. Kevin Habeel",
    email: "superadmin@tpq.com",
    no_hp: "081234567890",
    role: "superadmin",
    is_active: true,
    created_at: "2026-01-01T08:00:00Z"
  },
  {
    id: "admin_1",
    nama: "Ustadzah Siti Aminah",
    email: "admin@tpq.com",
    no_hp: "081298765432",
    role: "admin",
    is_active: true,
    created_at: "2026-01-02T10:00:00Z"
  },
  {
    id: "admin_2",
    nama: "Ustadz Ahmad Fauzi",
    email: "ahmad@tpq.com",
    no_hp: "081344556677",
    role: "admin",
    is_active: true,
    created_at: "2026-01-10T14:30:00Z"
  }
];

export const INITIAL_USERS: User[] = [
  {
    id: "murid_1",
    nama_lengkap: "Muhammad Al-Fatih",
    nama_panggilan: "Fatih",
    username: "fatih",
    tempat_lahir: "Jakarta",
    tanggal_lahir: "2018-05-12",
    jenis_kelamin: "L",
    nama_orang_tua: "Budi Santoso",
    no_hp_orang_tua: "08151234567",
    alamat: "Srengseng Sawah No. 12, Jagakarsa, Jakarta Selatan",
    foto: "",
    tanggal_masuk: "2026-01-15",
    current_level_id: "level_3",
    is_active: true,
    created_at: "2026-01-15T09:00:00Z"
  },
  {
    id: "murid_2",
    nama_lengkap: "Aisyah Humaira",
    nama_panggilan: "Aisyah",
    username: "aisyah",
    tempat_lahir: "Depok",
    tanggal_lahir: "2019-02-20",
    jenis_kelamin: "P",
    nama_orang_tua: "Rahmat Hidayat",
    no_hp_orang_tua: "08159876543",
    alamat: "Jl. Margonda Raya No. 45, Beji, Depok",
    foto: "",
    tanggal_masuk: "2026-01-15",
    current_level_id: "level_1",
    is_active: true,
    created_at: "2026-01-15T09:10:00Z"
  },
  {
    id: "murid_3",
    nama_lengkap: "Ali bin Abi Thalib",
    nama_panggilan: "Ali",
    username: "ali",
    tempat_lahir: "Bogor",
    tanggal_lahir: "2017-09-05",
    jenis_kelamin: "L",
    nama_orang_tua: "Hasan Bisri",
    no_hp_orang_tua: "08123344556",
    alamat: "Pancoran Mas Blok B-4, Depok",
    foto: "",
    tanggal_masuk: "2026-01-16",
    current_level_id: "level_4",
    is_active: true,
    created_at: "2026-01-16T10:00:00Z"
  },
  {
    id: "murid_4",
    nama_lengkap: "Fathimah Az-Zahra",
    nama_panggilan: "Fathimah",
    username: "fathimah",
    tempat_lahir: "Jakarta",
    tanggal_lahir: "2018-11-30",
    jenis_kelamin: "P",
    nama_orang_tua: "Sofyan Sauri",
    no_hp_orang_tua: "081387654321",
    alamat: "Kukusan, Beji, Depok",
    foto: "",
    tanggal_masuk: "2026-01-16",
    current_level_id: "level_6",
    is_active: true,
    created_at: "2026-01-16T10:15:00Z"
  },
  {
    id: "murid_5",
    nama_lengkap: "Umar Al-Faruq",
    nama_panggilan: "Umar",
    username: "umar",
    tempat_lahir: "Bandung",
    tanggal_lahir: "2017-04-18",
    jenis_kelamin: "L",
    nama_orang_tua: "Kurniawan",
    no_hp_orang_tua: "081911223344",
    alamat: "Jl. Siliwangi No. 102, Bandung",
    foto: "",
    tanggal_masuk: "2026-01-20",
    current_level_id: "level_7",
    is_active: true,
    created_at: "2026-01-20T14:00:00Z"
  },
  {
    id: "murid_6",
    nama_lengkap: "Khadijah Al-Kubra",
    nama_panggilan: "Khadijah",
    username: "khadijah",
    tempat_lahir: "Depok",
    tanggal_lahir: "2019-08-14",
    jenis_kelamin: "P",
    nama_orang_tua: "Arief Rahman",
    no_hp_orang_tua: "081677889900",
    alamat: "Perumahan Pesona Khayangan Blok C-12, Depok",
    foto: "",
    tanggal_masuk: "2026-01-22",
    current_level_id: "level_2",
    is_active: true,
    created_at: "2026-01-22T08:30:00Z"
  },
  {
    id: "murid_7",
    nama_lengkap: "Usman bin Affan",
    nama_panggilan: "Usman",
    username: "usman",
    tempat_lahir: "Jakarta",
    tanggal_lahir: "2017-12-01",
    jenis_kelamin: "L",
    nama_orang_tua: "Dahlan",
    no_hp_orang_tua: "081290909090",
    alamat: "Jl. Lenteng Agung Timur No. 34, Jakarta Selatan",
    foto: "",
    tanggal_masuk: "2026-02-01",
    current_level_id: "level_5",
    is_active: true,
    created_at: "2026-02-01T09:00:00Z"
  },
  {
    id: "murid_8",
    nama_lengkap: "Ahmad Ibrahim",
    nama_panggilan: "Ahmad",
    username: "ahmad",
    tempat_lahir: "Depok",
    tanggal_lahir: "2018-03-25",
    jenis_kelamin: "L",
    nama_orang_tua: "Mustafa",
    no_hp_orang_tua: "0818273645",
    alamat: "Pondok Cina Gg. Sawo No. 8, Beji, Depok",
    foto: "",
    tanggal_masuk: "2026-02-05",
    current_level_id: "level_8",
    is_active: true,
    created_at: "2026-02-05T10:00:00Z"
  },
  {
    id: "murid_9",
    nama_lengkap: "Zainab Az-Zahra",
    nama_panggilan: "Zainab",
    username: "zainab",
    tempat_lahir: "Jakarta",
    tanggal_lahir: "2019-06-11",
    jenis_kelamin: "P",
    nama_orang_tua: "Yusuf",
    no_hp_orang_tua: "081399001122",
    alamat: "Jl. Raya Citayam No. 15, Depok",
    foto: "",
    tanggal_masuk: "2026-02-10",
    current_level_id: "level_2",
    is_active: true,
    created_at: "2026-02-10T11:00:00Z"
  },
  {
    id: "murid_10",
    nama_lengkap: "Bilal bin Rabah",
    nama_panggilan: "Bilal",
    username: "bilal",
    tempat_lahir: "Bogor",
    tanggal_lahir: "2018-01-29",
    jenis_kelamin: "L",
    nama_orang_tua: "Said",
    no_hp_orang_tua: "0811223399",
    alamat: "Jl. Sawangan Indah Blok F-8, Sawangan, Depok",
    foto: "",
    tanggal_masuk: "2026-02-15",
    current_level_id: "level_3",
    is_active: true,
    created_at: "2026-02-15T09:30:00Z"
  },
  {
    id: "murid_11",
    nama_lengkap: "Safiyya Humaira",
    nama_panggilan: "Safiyya",
    username: "safiyya",
    tempat_lahir: "Bekasi",
    tanggal_lahir: "2019-10-10",
    jenis_kelamin: "P",
    nama_orang_tua: "Imran",
    no_hp_orang_tua: "081344445555",
    alamat: "Jl. KH Noer Ali No. 22, Bekasi Barat",
    foto: "",
    tanggal_masuk: "2026-03-01",
    current_level_id: "level_1",
    is_active: true,
    created_at: "2026-03-01T08:00:00Z"
  },
  {
    id: "murid_12",
    nama_lengkap: "Hasan Al-Bashri",
    nama_panggilan: "Hasan",
    username: "hasan",
    tempat_lahir: "Jakarta",
    tanggal_lahir: "2018-07-07",
    jenis_kelamin: "L",
    nama_orang_tua: "Sudirman",
    no_hp_orang_tua: "081299990000",
    alamat: "Cipedak, Jagakarsa, Jakarta Selatan",
    foto: "",
    tanggal_masuk: "2026-03-01",
    current_level_id: "level_4",
    is_active: true,
    created_at: "2026-03-01T08:15:00Z"
  }
];

export const INITIAL_LEVEL_HISTORIES: UserLevelHistory[] = [
  { id: "hist_1", user_id: "murid_1", level_id: "level_3", level_sebelumnya_id: "level_1", admin_id: "admin_super", tipe: "naik", catatan: "Lancar Iqra 2, berhak ke Iqra 3", created_at: "2026-03-10T16:00:00Z" },
  { id: "hist_2", user_id: "murid_2", level_id: "level_1", level_sebelumnya_id: null, admin_id: "admin_1", tipe: "awal", catatan: "Level penempatan pendaftaran awal", created_at: "2026-01-15T09:10:00Z" },
  { id: "hist_3", user_id: "murid_3", level_id: "level_4", level_sebelumnya_id: "level_3", admin_id: "admin_1", tipe: "naik", catatan: "Naik secara cepat karena sangat tekun", created_at: "2026-04-01T15:00:00Z" },
  { id: "hist_4", user_id: "murid_4", level_id: "level_6", level_sebelumnya_id: "level_5", admin_id: "admin_super", tipe: "naik", catatan: "Tajwid luar biasa matang", created_at: "2026-05-12T16:30:00Z" },
  { id: "hist_5", user_id: "murid_5", level_id: "level_7", level_sebelumnya_id: "level_6", admin_id: "admin_2", tipe: "naik", catatan: "Nafas panjang, lagu makam baik", created_at: "2026-05-20T17:00:00Z" },
  { id: "hist_6", user_id: "murid_6", level_id: "level_2", level_sebelumnya_id: "level_1", admin_id: "admin_1", tipe: "naik", catatan: "Sudah hafal makhraj hija'iyah tunggal", created_at: "2026-04-18T16:00:00Z" }
];

export const INITIAL_ABSENSIS: Absensi[] = [
  { id: "abs_1", user_id: "murid_1", admin_id: "admin_1", tanggal: "2026-06-18", sesi: "Sore", status: "hadir", created_at: "2026-06-18T16:00:00Z" },
  { id: "abs_2", user_id: "murid_2", admin_id: "admin_1", tanggal: "2026-06-18", sesi: "Sore", status: "hadir", created_at: "2026-06-18T16:01:00Z" },
  { id: "abs_3", user_id: "murid_3", admin_id: "admin_2", tanggal: "2026-06-18", sesi: "Sore", status: "izin", catatan: "Acara keluarga", created_at: "2026-06-18T16:02:00Z" },
  { id: "abs_4", user_id: "murid_4", admin_id: "admin_2", tanggal: "2026-06-18", sesi: "Sore", status: "hadir", created_at: "2026-06-18T16:03:00Z" },
  { id: "abs_5", user_id: "murid_5", admin_id: "admin_1", tanggal: "2026-06-18", sesi: "Sore", status: "sakit", catatan: "Demam", created_at: "2026-06-18T16:04:00Z" },
  
  { id: "abs_6", user_id: "murid_1", admin_id: "admin_1", tanggal: "2026-06-19", sesi: "Sore", status: "hadir", created_at: "2026-06-19T16:00:00Z" },
  { id: "abs_7", user_id: "murid_2", admin_id: "admin_1", tanggal: "2026-06-19", sesi: "Sore", status: "sakit", catatan: "Batuk pilek", created_at: "2026-06-19T16:01:00Z" },
  { id: "abs_8", user_id: "murid_3", admin_id: "admin_1", tanggal: "2026-06-19", sesi: "Sore", status: "hadir", created_at: "2026-06-19T16:02:00Z" },
  { id: "abs_9", user_id: "murid_4", admin_id: "admin_1", tanggal: "2026-06-19", sesi: "Sore", status: "hadir", created_at: "2026-06-19T16:03:00Z" },
  { id: "abs_10", user_id: "murid_5", admin_id: "admin_1", tanggal: "2026-06-19", sesi: "Sore", status: "hadir", created_at: "2026-06-19T16:04:00Z" }
];

export const INITIAL_PENILAIAN_BACAS: PenilaianBaca[] = [
  {
    id: "read_1",
    user_id: "murid_1",
    admin_id: "admin_1",
    tanggal: "2026-06-17",
    jenis_bacaan: "iqra",
    jilid_juz: 3,
    halaman_ayat: 14,
    keterangan_posisi: "Iqra 3 Halaman 14",
    kelancaran: "lancar",
    catatan_tajwid: "Bagus, mad thabi'i konsisten 2 harakat.",
    catatan_umum: "Pertahankan ketukan membacanya.",
    created_at: "2026-06-17T16:30:00Z"
  },
  {
    id: "read_2",
    user_id: "murid_2",
    admin_id: "admin_1",
    tanggal: "2026-06-17",
    jenis_bacaan: "iqra",
    jilid_juz: 1,
    halaman_ayat: 5,
    keterangan_posisi: "Iqra 1 Halaman 5",
    kelancaran: "cukup",
    catatan_tajwid: "Makhraj huruf ta dan tsa masih tertukar.",
    catatan_umum: "Masih ragu saat mengucap huruf tsa.",
    created_at: "2026-06-17T16:35:00Z"
  },
  {
    id: "read_3",
    user_id: "murid_3",
    admin_id: "admin_2",
    tanggal: "2026-06-18",
    jenis_bacaan: "iqra",
    jilid_juz: 4,
    halaman_ayat: 22,
    keterangan_posisi: "Iqra 4 Halaman 22",
    kelancaran: "lancar",
    catatan_tajwid: "Qalqalah sugra dan kubra sudah dapat dibedakan.",
    catatan_umum: "Hebat, cepat paham contohnya.",
    created_at: "2026-06-18T16:40:00Z"
  },
  {
    id: "read_4",
    user_id: "murid_4",
    admin_id: "admin_super",
    tanggal: "2026-06-18",
    jenis_bacaan: "iqra",
    jilid_juz: 6,
    halaman_ayat: 10,
    keterangan_posisi: "Iqra 6 Halaman 10",
    kelancaran: "lancar",
    catatan_tajwid: "Idgham bighunnah sangat dengung dan sempurna.",
    catatan_umum: "Siap diproyeksikan masuk Al-Qur'an segera.",
    created_at: "2026-06-18T16:45:00Z"
  },
  {
    id: "read_5",
    user_id: "murid_5",
    admin_id: "admin_2",
    tanggal: "2026-06-19",
    jenis_bacaan: "iqra",
    jilid_juz: 7,
    halaman_ayat: 25,
    keterangan_posisi: "Iqra 6 Halaman 25",
    kelancaran: "cukup",
    catatan_tajwid: "Ghunnah musyaddadah masih diringkas, kurang dengung.",
    catatan_umum: "Perlu diulang halaman ini besok.",
    created_at: "2026-06-19T16:50:00Z"
  },
  {
    id: "read_6",
    user_id: "murid_8",
    admin_id: "admin_super",
    tanggal: "2026-06-19",
    jenis_bacaan: "alquran",
    jilid_juz: 30,
    halaman_ayat: 2,
    keterangan_posisi: "Surat An-Naba Ayat 1-10",
    kelancaran: "lancar",
    catatan_tajwid: "Lafadz Mad Aridh Lissukun dibaca panjang sedang.",
    catatan_umum: "Suara lantang dan penjiwaan baik.",
    created_at: "2026-06-19T16:55:00Z"
  }
];

export const INITIAL_PENILAIAN_HAFALANS: PenilaianHafalan[] = [
  { id: "haf_1", user_id: "murid_1", admin_id: "admin_1", tanggal: "2026-06-15", jenis_hafalan: "surat", nama_item: "Al-Fatihah", status: "hafal_sempurna", catatan: "Fasih dan mulus", created_at: "2026-06-15T16:00:00Z" },
  { id: "haf_2", user_id: "murid_1", admin_id: "admin_1", tanggal: "2026-06-18", jenis_hafalan: "doa", nama_item: "Doa Sebelum Makan", status: "hafal_sempurna", catatan: "Lancar dengan tajwid yang pas", created_at: "2026-06-18T16:10:00Z" },
  { id: "haf_3", user_id: "murid_2", admin_id: "admin_1", tanggal: "2026-06-18", jenis_hafalan: "surat", nama_item: "Al-Ikhlas", status: "hafal_dengan_kesalahan", catatan: "Tertukar di ayat 3, tapi lancar", created_at: "2026-06-18T16:20:00Z" },
  { id: "haf_4", user_id: "murid_3", admin_id: "admin_2", tanggal: "2026-06-19", jenis_hafalan: "hadist", nama_item: "Adab Kebersihan", status: "hafal_sempurna", catatan: "Lafad hadits sangat tepat dilingkupi makharij", created_at: "2026-06-19T16:30:00Z" },
  { id: "haf_5", user_id: "murid_4", admin_id: "admin_super", tanggal: "2026-06-19", jenis_hafalan: "surat", nama_item: "An-Nas", status: "hafal_sempurna", catatan: "Mumuas, pelantunan tartil", created_at: "2026-06-19T16:40:00Z" }
];

export const INITIAL_PENILAIAN_TULISES: PenilaianTulis[] = [
  { id: "write_val_1", user_id: "murid_1", admin_id: "admin_1", tanggal: "2026-06-16", materi: "Menebalkan Huruf Jim, Ha, Kho", nilai: 85, grade: "B", catatan: "Rapi, sedikit melewati garis panduan.", created_at: "2026-06-16T15:30:00Z" },
  { id: "write_val_2", user_id: "murid_2", admin_id: "admin_1", tanggal: "2026-06-16", materi: "Menulis Huruf Alif & Ba Mandiri", nilai: 70, grade: "C", catatan: "Ketinggian tiang alif agak bungkuk.", created_at: "2026-06-16T15:35:00Z" },
  { id: "write_val_3", user_id: "murid_3", admin_id: "admin_2", tanggal: "2026-06-18", materi: "Menyalin QS Al-Fatihah Ayat 1-3", nilai: 95, grade: "A", catatan: "Luar biasa indah dan peletakan harakat sangat rapi.", created_at: "2026-06-18T15:40:00Z" },
  { id: "write_val_4", user_id: "murid_4", admin_id: "admin_super", tanggal: "2026-06-18", materi: "Menyalin Kata Bersambung Hijaiyah", nilai: 92, grade: "A", catatan: "Kerapihan luar biasa.", created_at: "2026-06-18T15:45:00Z" }
];

export const INITIAL_PENILAIAN_PRAKTIKS: PenilaianPraktik[] = [
  {
    id: "prac_1",
    user_id: "murid_1",
    admin_id: "admin_1",
    tanggal: "2026-06-16",
    jenis_praktik: "wudhu",
    catatan: "Gerakan membasuh siku kiri sering terlewat sedikit.",
    created_at: "2026-06-16T16:15:00Z",
    komponen: [
      { nama_komponen: "Niat Wudhu", is_terpenuhi: true },
      { nama_komponen: "Membaca Bismillah", is_terpenuhi: true },
      { nama_komponen: "Membasuh Kedua Telapak Tangan", is_terpenuhi: true },
      { nama_komponen: "Berkumur-kumur", is_terpenuhi: true },
      { nama_komponen: "Membasuh/Menghirup Air ke Hidung", is_terpenuhi: true },
      { nama_komponen: "Membasuh Muka", is_terpenuhi: true },
      { nama_komponen: "Membasuh Tangan Kanan hingga Siku", is_terpenuhi: true },
      { nama_komponen: "Membasuh Tangan Kiri hingga Siku", is_terpenuhi: false },
      { nama_komponen: "Mengusap Kepala", is_terpenuhi: true },
      { nama_komponen: "Mengusap Kedua Daun Telinga", is_terpenuhi: true },
      { nama_komponen: "Membasuh Kaki Kanan hingga Mata Kaki", is_terpenuhi: true },
      { nama_komponen: "Membasuh Kaki Kiri hingga Mata Kaki", is_terpenuhi: true },
      { nama_komponen: "Tertib (Berurutan)", is_terpenuhi: true },
      { nama_komponen: "Doa Setelah Wudhu", is_terpenuhi: false }
    ]
  },
  {
    id: "prac_2",
    user_id: "murid_3",
    admin_id: "admin_2",
    tanggal: "2026-06-18",
    jenis_praktik: "sholat_fardhu",
    catatan: "Gerakan Sujud dahi belum menempel matras sepenuhnya, namun dimaafkan. Niat dan urut sangat paham.",
    created_at: "2026-06-18T16:20:00Z",
    komponen: [
      { nama_komponen: "Niat Sholat", is_terpenuhi: true },
      { nama_komponen: "Takbiratul Ihram", is_terpenuhi: true },
      { nama_komponen: "Doa Iftitah", is_terpenuhi: true },
      { nama_komponen: "Membaca Al-Fatihah", is_terpenuhi: true },
      { nama_komponen: "Membaca Surat/Ayat", is_terpenuhi: true },
      { nama_komponen: "Ruku' dengan Benar + Membaca Tasbih Ruku", is_terpenuhi: true },
      { nama_komponen: "I'tidal + Doa I'tidal", is_terpenuhi: true },
      { nama_komponen: "Sujud dengan Benar + Membaca Tasbih Sujud", is_terpenuhi: false },
      { nama_komponen: "Duduk antara Dua Sujud + Doa", is_terpenuhi: true },
      { nama_komponen: "Tasyahud Awal", is_terpenuhi: true },
      { nama_komponen: "Tasyahud Akhir + Shalawat", is_terpenuhi: true },
      { nama_komponen: "Salam", is_terpenuhi: true },
      { nama_komponen: "Tertib", is_terpenuhi: true }
    ]
  }
];

export const INITIAL_ANNOUNCEMENTS: Pengumuman[] = [
  {
    id: "ann_1",
    admin_id: "admin_super",
    judul: "Pemberitahuan Ujian Kenaikan Jilid Bersama (Sore)",
    isi: "Diberitahukan kepada seluruh Murid dan Orang Tua/Wali bahwa TPQ akan mengadakan Ujian Kenaikan Jilid masif pada hari Senin, 22 Juni 2026 pukul 16:00. Mohon putra-putrinya dipersiapkan hafalannya masing-masing dengan mengulang materi di rumah melalui Menu Belajar portal ini.",
    target_semua: true,
    level_target_id: null,
    tanggal_mulai: "2026-06-15",
    tanggal_berakhir: "2026-06-25",
    status: "published",
    created_at: "2026-06-15T08:00:00Z"
  },
  {
    id: "ann_2",
    admin_id: "admin_1",
    judul: "Materi Khusus Pra-Iqra: Pengenalan Huruf Tanwin",
    isi: "Bagi murid khusus level Pra-Iqra dan Iqra 1, silakan mengulang hafalan Iqra makhraj bersuara. Kami menambahkan panduan wudhu interaktif di menu Belajar secara offline.",
    target_semua: false,
    level_target_id: "level_1",
    tanggal_mulai: "2026-06-17",
    tanggal_berakhir: "2026-06-24",
    status: "published",
    created_at: "2026-06-17T11:00:00Z"
  }
];

export const INITIAL_STORIES: CeritaKisah[] = [
  {
    id: "story_1",
    admin_id: "admin_super",
    judul: "Kisah Keteladanan Nabi Muhammad SAW dengan Seekor Kucing",
    thumbnail: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=500&auto=format&fit=crop&q=60",
    konten: `
      <p>Nabi Muhammad SAW adalah sosok penyayang semua makhluk hidup, termasuk hewan. Kucing kesayangan beliau dinamakan Muezza.</p>
      <p>Suatu hari ketika Nabi hendak mengambil jubahnya, beliau melihat Muezza sedang tidur dengan nyenyak di atas lengan jubahnya. Bukannya membangunkan Muezza, Nabi justru menggunting lengan jubah tersebut agar kucingnya tetap bisa tidur nyenyak tanpa terganggu.</p>
      <p>Ketika beliau pulang, Muezza bangun dan merunduk bersujud kepada Nabi. Beliau lalu mengelus tubuh kucing tersebut sebanyak 3 kali dengan rasa kasih sayang yang tulus.</p>
      <p><strong>Keteladanan:</strong> Dari cerita ini, kita diajarkan untuk menghormati, mengasihi, dan menyayangi sesama makhluk hidup, terutama hewan piaraan yang lemah.</p>
    `,
    kategori: "kisah_nabi",
    level_target_id: null,
    status: "published",
    created_at: "2026-05-15T08:00:00Z"
  },
  {
    id: "story_2",
    admin_id: "admin_1",
    judul: "Kejujuran Gadis Pemerah Susu di Zaman Khalifah Umar",
    thumbnail: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=500&auto=format&fit=crop&q=60",
    konten: `
      <p>Di malam hari, Khalifah Umar bin Khattab r.a. sedang berkeliling mengamati kehidupan rakyatnya secara langsung. Beliau lalu beristirahat di dekat sebuah rumah keluarga pemerah susu.</p>
      <p>Tiba-tiba beliau mendengar percakapan antara seorang ibu dan anak perempuannya. Sang Ibu berkata, "Campurkan susu segar itu dengan air agar jumlahnya banyak sehingga besok kita bisa mendapat uang lebih banyak."</p>
      <p>Namun putrinya menolak dengan lembut, "Ibu, bukankah Khalifah Umar telah melarang kita mencurangi timbangan susu dengan air?". Sang Ibu menjawab, "Tetapi Khalifah Umar kan tidak mendengar dan tidak melihat kita di malam hari begini."</p>
      <p>Si gadis berkata dengan jujur, "Jika Umar tidak melihat kita, sesungguhnya Tuhannya Umar (Allah SWT) Maha Melihat segalanya."</p>
      <p>Mendengar kejujuran gadis tersebut, Khalifah Umar sangat terharu dan di kemudian hari menjodohkan putranya dengan gadis yang jujur tersebut.</p>
      <p><strong>Keteladanan:</strong> Kejujuran adalah mahkota seorang muslim. Selalu sadar bahwa Allah SWT melihat seluruh gerak-gerik kita kapan pun dan di mana pun berada.</p>
    `,
    kategori: "kisah_sahabat",
    level_target_id: null,
    status: "published",
    created_at: "2026-05-20T10:00:00Z"
  }
];

export const INITIAL_PANDUANS: PanduanPraktik[] = [
  {
    id: "guide_1",
    admin_id: "admin_super",
    judul: "Panduan Berwudhu yang Benar & Tertib",
    cover_image: "https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?w=500&auto=format&fit=crop&q=60",
    deskripsi: "Mempelajari rukun dan tata cara bersuci (wudhu) dari awal mulanya sesuai sunnah Nabi SAW.",
    jenis_praktik: "Wudhu",
    level_target_id: null,
    status: "published",
    langkah: [
      {
        nomor_urut: 1,
        judul_langkah: "Membaca Bismillah & Mencuci Tangan",
        deskripsi: "Membaca 'Bismillahir-rahmanir-rahim' lalu membersihkan kedua telapak tangan secara bergantian sebanyak tiga kali hingga merata ke sela-sela jari."
      },
      {
        nomor_urut: 2,
        judul_langkah: "Berkumur-kumur",
        deskripsi: "Memasukkan air ke mulut lalu berkumur-kumur sebanyak tiga kali untuk membersihkan sisa makanan dalam mulut."
      },
      {
        nomor_urut: 3,
        judul_langkah: "Menghirup air ke hidung (Istinsyaq)",
        deskripsi: "Menghirup air ke dalam lubang hidung sebanyak 3 kali kemudian mengeluarkannya kembali dengan tangan kiri untuk menjaga kesucian saluran pernafasan."
      },
      {
        nomor_urut: 4,
        judul_langkah: "Membasuh Muka secara Sempurna",
        deskripsi: "Membasuh wajah dengan air sebanyak tiga kali secara merata dari batas tumbuhnya rambut kepala sampai dagu, dan dari telinga kanan ke telinga kiri seiring dengan membaca niat wudhu dalam hati."
      },
      {
        nomor_urut: 5,
        judul_langkah: "Membasuh Kedua Tangan Hingga Siku",
        deskripsi: "Membasuh tangan kanan hingga siku sebanyak tiga kali terlebih dahulu, dilanjutkan dengan membasuh tangan kiri tiga kali."
      },
      {
        nomor_urut: 6,
        judul_langkah: "Mengusap Sebagian Kepala/Rambut",
        deskripsi: "Mengusap sebagian atau seluruh kepala dengan tangan yang basah dari depan hingga tengkuk sebanyak tiga kali."
      },
      {
        nomor_urut: 7,
        judul_langkah: "Mengusap Kedua Daun Telinga",
        deskripsi: "Mengusap bagian dalam dan luar kedua telinga dengan jari telunjuk dan ibu jari secara bersamaan sebanyak tiga kali."
      },
      {
        nomor_urut: 8,
        judul_langkah: "Membasuh Kedua Kaki Hingga Mata Kaki",
        deskripsi: "Membasuh kaki kanan hingga mata kaki tiga kali, pastikan sela-sela jari kaki terbasuh air, dilanjutkan dengan kaki kiri sebanyak tiga kali."
      },
      {
        nomor_urut: 9,
        judul_langkah: "Membaca Doa Setelah Selesai Wudhu",
        deskripsi: "Menghadap kiblat lalu berdoa: 'Asyhadu alla ilaha illallah wahdahu la syarika lah, wa asyhadu anna muhammadan 'abduhu wa rasuluh. Allahummaj'alni minat-tawwabina waj'alni minal-mutathahhirin'."
      }
    ],
    created_at: "2026-06-01T08:00:00Z"
  },
  {
    id: "guide_2",
    admin_id: "admin_super",
    judul: "Panduan Gerakan Sholat Fardhu 2 Raka'at",
    cover_image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500&auto=format&fit=crop&q=60",
    deskripsi: "Langkah demi langkah rukun jasmaniah sholat agar gerakannya kokoh, khusyuk, dan sesuai rukun fiqih.",
    jenis_praktik: "Sholat",
    level_target_id: null,
    status: "published",
    langkah: [
      {
        nomor_urut: 1,
        judul_langkah: "Berdiri Tegak & Takbiratul Ihram",
        deskripsi: "Berdiri tegak menghadap kiblat, mengangkat kedua tangan setinggi telinga (untuk laki-laki) atau dada (untuk perempuan) sembari mengucap 'Allahu Akbar'."
      },
      {
        nomor_urut: 2,
        judul_langkah: "Bersedekep & Membaca Al-Fatihah",
        deskripsi: "Meletakkan tangan kanan di atas tangan kiri di bawah dada, pandangan mata mengarah ke tempat sujud. Membaca doa Iftitah, lalu dilanjutkan Al-Fatihah dan surat pendek."
      },
      {
        nomor_urut: 3,
        judul_langkah: "Ruku' dengan Tuma'ninah",
        deskripsi: "Membungkukkan badan membentuk sudut 90 derajat, punggung dan kepala lurus sejajar, memegang lutut dengan telapak tangan, mengucap tasbih ruku sebanyak tiga kali."
      },
      {
        nomor_urut: 4,
        judul_langkah: "I'tidal (Berdiri tegak dari Ruku')",
        deskripsi: "Bangkit berdiri kokoh sembari mengucap 'Sami'allahu liman hamidah', diikuti tuma'ninah membaca 'Rabbana lakal-hamdu...'"
      },
      {
        nomor_urut: 5,
        judul_langkah: "Sujud secara Khusyuk",
        deskripsi: "Meletakkan dahi, hidung, kedua telapak tangan, kedua lutut, dan bagian dalam ujung-ujung jari kaki ke lantai. Mengucapkan bacaan tasbih sujud sebanyak tiga kali."
      },
      {
        nomor_urut: 6,
        judul_langkah: "Duduk di Antara Dua Sujud",
        deskripsi: "Duduk iftirasyl (menduduki kaki kiri, kaki kanan ditegakkan) sembari membaca doa ampunan dan rahmat: 'Rabbighfirli warhamni wajburni warfa'ni warzuqni wahdini wa 'afini wa'fu 'anni'."
      },
      {
        nomor_urut: 7,
        judul_langkah: "Tasyahud Akhir & Mengucap Salam",
        deskripsi: "Duduk tawarruk (pantat menempel langsung ke alas sujud, kaki kiri dimasukkan ke bawah kaki kanan), menunjuk dengan telunjuk kanan kala mengucap syahadat. Lalu diakhiri menengok kanan dan kiri mengucap Salam."
      }
    ],
    created_at: "2026-06-02T10:00:00Z"
  }
];

// Helper functions for persistent database management

export const INITIAL_DB: TPQDatabase = {
  levels: INITIAL_LEVELS,
  admins: INITIAL_ADMINS,
  users: INITIAL_USERS,
  level_histories: INITIAL_LEVEL_HISTORIES,
  absensis: INITIAL_ABSENSIS,
  penilaian_bacas: INITIAL_PENILAIAN_BACAS,
  penilaian_hafalans: INITIAL_PENILAIAN_HAFALANS,
  penilaian_tulises: INITIAL_PENILAIAN_TULISES,
  penilaian_praktiks: INITIAL_PENILAIAN_PRAKTIKS,
  cerita_kisahs: INITIAL_STORIES,
  panduan_praktiks: INITIAL_PANDUANS,
  pengumumans: INITIAL_ANNOUNCEMENTS,
  duas: INITIAL_DOAS,
  hadiths: INITIAL_HADISTS,
  system_config: {
    nama_tpq: "TPQ Al-Istiqomah",
    logo_url: "🕌",
    deskripsi: "Membangun Generasi Rabbani Berkarakter Mulia, Cinta Al-Qur'an dan Sunnah.",
    tahun_ajaran: "2026/2027",
    sesi_list: ["Pagi", "Sore", "Malam"]
  }
};

const DB_KEY = 'TPQ_LMS_DB_STORAGE';

export function getDatabase(): TPQDatabase {
  const stored = localStorage.getItem(DB_KEY);
  if (!stored) {
    localStorage.setItem(DB_KEY, JSON.stringify(INITIAL_DB));
    return INITIAL_DB;
  }
  try {
    return JSON.parse(stored);
  } catch (e) {
    console.error("Failed to parse TPQ Database. Resetting representation.", e);
    return INITIAL_DB;
  }
}

export function saveDatabase(db: TPQDatabase): void {
  localStorage.setItem(DB_KEY, JSON.stringify(db));
}
