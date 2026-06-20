/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Admin {
  id: string;
  nama: string;
  email: string;
  no_hp: string;
  role: 'superadmin' | 'admin';
  is_active: boolean;
  created_at: string;
}

export interface Level {
  id: string;
  nama: string;
  urutan: number;
  deskripsi?: string;
}

export interface User {
  id: string;
  nama_lengkap: string;
  nama_panggilan: string;
  username: string;
  tempat_lahir?: string;
  tanggal_lahir?: string;
  jenis_kelamin: 'L' | 'P';
  nama_orang_tua?: string;
  no_hp_orang_tua?: string;
  alamat?: string;
  foto?: string;
  tanggal_masuk: string;
  current_level_id: string; // references Level.id
  is_active: boolean;
  created_at: string;
}

export interface UserLevelHistory {
  id: string;
  user_id: string;
  level_id: string;
  level_sebelumnya_id: string | null;
  admin_id: string;
  tipe: 'awal' | 'naik' | 'turun';
  catatan?: string;
  created_at: string;
}

export interface Absensi {
  id: string;
  user_id: string;
  admin_id: string;
  tanggal: string; // YYYY-MM-DD
  sesi: string; // Pagi, Sore, Malam
  status: 'hadir' | 'izin' | 'sakit' | 'alpha';
  catatan?: string;
  created_at: string;
}

export interface PenilaianBaca {
  id: string;
  user_id: string;
  admin_id: string;
  tanggal: string;
  jenis_bacaan: 'iqra' | 'alquran' | 'tilawah';
  jilid_juz?: number; // Jilid (1-6) atau Juz (1-30)
  halaman_ayat?: number; // Halaman atau Ayat
  keterangan_posisi?: string; // Misal: "Al-Baqarah ayat 30"
  kelancaran: 'lancar' | 'cukup' | 'perlu_latihan';
  catatan_tajwid?: string;
  catatan_umum?: string;
  created_at: string;
}

export interface PenilaianHafalan {
  id: string;
  user_id: string;
  admin_id: string;
  tanggal: string;
  jenis_hafalan: 'surat' | 'hadist' | 'doa';
  nama_item: string;
  status: 'hafal_sempurna' | 'hafal_dengan_kesalahan' | 'perlu_diulang';
  catatan?: string;
  created_at: string;
}

export interface PenilaianTulis {
  id: string;
  user_id: string;
  admin_id: string;
  tanggal: string;
  materi: string;
  nilai: number; // 0-100
  grade: 'A' | 'B' | 'C' | 'D';
  catatan?: string;
  created_at: string;
}

export interface KomponenPraktik {
  nama_komponen: string;
  is_terpenuhi: boolean;
}

export interface PenilaianPraktik {
  id: string;
  user_id: string;
  admin_id: string;
  tanggal: string;
  jenis_praktik: 'wudhu' | 'sholat_fardhu' | 'sholat_sunnah' | 'tayamum' | 'membaca_doa';
  catatan?: string;
  komponen: KomponenPraktik[];
  created_at: string;
}

export interface Surah {
  id: number; // 1-114
  nama_arab: string;
  nama_latin: string;
  nama_indonesia: string;
  arti: string;
  tempat_turun: 'makkah' | 'madinah';
  jumlah_ayat: number;
  level_target_id?: string; // Tagging level rekomendasi (optional)
}

export interface Ayat {
  id: string;
  surah_id: number;
  nomor_ayat: number;
  teks_arab: string;
  teks_latin?: string;
  terjemahan: string;
}

export interface Doa {
  id: string;
  judul: string;
  teks_arab: string;
  transliterasi: string;
  terjemahan: string;
  kategori: string;
  is_active: boolean;
  urutan?: number;
}

export interface Hadist {
  id: string;
  teks_arab: string;
  terjemahan: string;
  sumber_kitab: string;
  perawi?: string;
  kategori?: string;
  is_active: boolean;
}

export interface CeritaKisah {
  id: string;
  admin_id: string;
  judul: string;
  thumbnail?: string;
  konten: string; // HTML string
  kategori: 'kisah_nabi' | 'kisah_sahabat' | 'islami_lainnya';
  level_target_id: string | null;
  status: 'draft' | 'published';
  created_at: string;
}

export interface LangkahPanduan {
  nomor_urut: number;
  judul_langkah: string;
  deskripsi: string;
  gambar?: string;
}

export interface PanduanPraktik {
  id: string;
  admin_id: string;
  judul: string;
  cover_image?: string;
  deskripsi: string;
  jenis_praktik: string;
  level_target_id: string | null;
  status: 'draft' | 'published';
  langkah: LangkahPanduan[];
  created_at: string;
}

export interface Pengumuman {
  id: string;
  admin_id: string;
  judul: string;
  isi: string;
  target_semua: boolean;
  level_target_id: string | null;
  tanggal_mulai: string;
  tanggal_berakhir: string | null;
  status: 'draft' | 'published';
  created_at: string;
}

export interface TPQDatabase {
  levels: Level[];
  admins: Admin[];
  users: User[];
  level_histories: UserLevelHistory[];
  absensis: Absensi[];
  penilaian_bacas: PenilaianBaca[];
  penilaian_hafalans: PenilaianHafalan[];
  penilaian_tulises: PenilaianTulis[];
  penilaian_praktiks: PenilaianPraktik[];
  cerita_kisahs: CeritaKisah[];
  panduan_praktiks: PanduanPraktik[];
  pengumumans: Pengumuman[];
  duas: Doa[];
  hadiths: Hadist[];
  system_config: {
    nama_tpq: string;
    logo_url: string;
    deskripsi: string;
    tahun_ajaran: string;
    sesi_list: string[];
  };
}

export type CurrentUser = 
  | { role: 'superadmin'; data: Admin }
  | { role: 'admin'; data: Admin }
  | { role: 'murid'; data: User }
  | null;
