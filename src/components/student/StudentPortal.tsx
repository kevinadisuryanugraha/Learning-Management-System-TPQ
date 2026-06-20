/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { User, TPQDatabase, Doa, Hadist, CeritaKisah, PanduanPraktik } from '../../types';
import { 
  Book, 
  HelpCircle, 
  Heart, 
  Calendar, 
  Star, 
  ChevronRight, 
  ChevronLeft, 
  Check, 
  FileText, 
  Megaphone,
  BookOpen,
  Award,
  LogOut,
  Sparkles,
  Home
} from 'lucide-react';

interface StudentPortalProps {
  database: TPQDatabase;
  currentUser: User;
  onLogout: () => void;
}

export default function StudentPortal({ database, currentUser, onLogout }: StudentPortalProps) {
  // Navigation tabs: 'home' | 'rapor' | 'kurikulum' | 'cerita' | 'praktik'
  const [activeTab, setActiveTab] = useState<'home' | 'rapor' | 'kurikulum' | 'cerita' | 'praktik'>('home');

  // Sub-navigation inside kurikulum tab: 'doa' | 'hadist'
  const [kurikulumTab, setKurikulumTab] = useState<'doa' | 'hadist'>('doa');

  // Interactive local states for memorization marks (Local storage backed per child)
  const [memorizedDoas, setMemorizedDoas] = useState<Record<string, boolean>>(() => {
    try {
      const stored = localStorage.getItem(`memorized_doas_${currentUser.id}`);
      return stored ? JSON.parse(stored) : {};
    } catch {
      return {};
    }
  });

  const [memorizedHadiths, setMemorizedHadiths] = useState<Record<string, boolean>>(() => {
    try {
      const stored = localStorage.getItem(`memorized_hadith_${currentUser.id}`);
      return stored ? JSON.parse(stored) : {};
    } catch {
      return {};
    }
  });

  // Track currently active story being read
  const [selectedStory, setSelectedStory] = useState<CeritaKisah | null>(null);

  // Track currently active practical guide slide-show
  const [selectedGuide, setSelectedGuide] = useState<PanduanPraktik | null>(null);
  const [guideSlideIndex, setGuideSlideIndex] = useState<number>(0);

  // Toggle memoizations
  const handleToggleDoaMemo = (id: string) => {
    const updated = { ...memorizedDoas, [id]: !memorizedDoas[id] };
    setMemorizedDoas(updated);
    localStorage.setItem(`memorized_doas_${currentUser.id}`, JSON.stringify(updated));
  };

  const handleToggleHadistMemo = (id: string) => {
    const updated = { ...memorizedHadiths, [id]: !memorizedHadiths[id] };
    setMemorizedHadiths(updated);
    localStorage.setItem(`memorized_hadith_${currentUser.id}`, JSON.stringify(updated));
  };

  // Derive specialized child KPI metrics
  const stats = React.useMemo(() => {
    // 1. Attendance statistics
    const studentAbs = database.absensis.filter(a => a.user_id === currentUser.id);
    const totalSesi = studentAbs.length;
    const hadir = studentAbs.filter(a => a.status === 'hadir').length;
    const rate = totalSesi > 0 ? Math.round((hadir / totalSesi) * 100) : 100;

    // 2. Announcements aimed at this specific learning level or 'target_semua: true'
    const targetAnnouncements = database.pengumumans.filter(p => 
      p.status === 'published' && (p.target_semua || p.level_target_id === currentUser.current_level_id)
    );

    // 3. Current Level metadata
    const currentLevel = database.levels.find(l => l.id === currentUser.current_level_id);

    return { totalSesi, hadir, rate, targetAnnouncements, currentLevel };
  }, [database, currentUser]);

  // Derive Report Card Calculations (matches ReportManagement algorithm for precise alignment)
  const raportCard = React.useMemo(() => {
    const currentAbsensis = database.absensis.filter(a => a.user_id === currentUser.id);
    const totalA = currentAbsensis.length;
    const h = currentAbsensis.filter(a => a.status === 'hadir').length;
    const i = currentAbsensis.filter(a => a.status === 'izin').length;
    const s = currentAbsensis.filter(a => a.status === 'sakit').length;
    const rate = totalA > 0 ? Math.round(((h + i + s) / totalA) * 100) : 100;

    const currentBacas = database.penilaian_bacas.filter(b => b.user_id === currentUser.id);
    const latestBaca = currentBacas.sort((a,b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())[0];

    const currentHafalans = database.penilaian_hafalans.filter(h => h.user_id === currentUser.id);
    const hafalSempurnaCount = currentHafalans.filter(h => h.status === 'hafal_sempurna').length;

    const currentTulises = database.penilaian_tulises.filter(t => t.user_id === currentUser.id);
    const meanTulisScore = currentTulises.length > 0 
      ? Math.round(currentTulises.reduce((sum, item) => sum + item.nilai, 0) / currentTulises.length) 
      : 80;

    const currentPraktiks = database.penilaian_praktiks.filter(p => p.user_id === currentUser.id);
    const latestPraktik = currentPraktiks.sort((a,b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())[0];

    return {
      presence: { absolute: h, rate },
      baca: {
        posisi: latestBaca ? latestBaca.keterangan_posisi : "Iqra Jilid Awal",
        kelancaran: latestBaca ? latestBaca.kelancaran : "LANCAR",
        catatan: latestBaca ? (latestBaca.catatan_tajwid || latestBaca.catatan_umum || "Menunjukkan minat baca luar biasa.") : "Sangat giat membaca harakat dasar."
      },
      hafalan: { total: currentHafalans.length, sempurna: hafalSempurnaCount },
      tulis: { ratarata: meanTulisScore, grade: meanTulisScore >= 90 ? 'A' : meanTulisScore >= 75 ? 'B' : meanTulisScore >= 60 ? 'C' : 'D' },
      praktik: latestPraktik ? {
        jenis: latestPraktik.jenis_praktik.toUpperCase(),
        terpenuhi: latestPraktik.komponen.filter(c => c.is_terpenuhi).length,
        total_komp: latestPraktik.komponen.length,
        catatan: latestPraktik.catatan || "Gerakan sudah khusyuk dan rapi."
      } : {
        jenis: "WUDHU",
        terpenuhi: 14,
        total_komp: 14,
        catatan: "Gerakan tertib dan doa fasih."
      }
    };
  }, [database, currentUser]);

  return (
    <div className="h-full max-h-full flex flex-col bg-[#FDFBF7] font-sans select-none relative overflow-hidden">
      
      {/* Top Sleek Mobile Header */}
      <header className="bg-white border-b border-[#E5E1DA] text-[#4F4A45] px-4 py-2.5 flex items-center justify-between shrink-0 shadow-xs z-20">
        <div className="flex items-center gap-2">
          <span className="text-xl p-1 bg-[#FDFBF7] border border-[#E5E1DA] rounded-lg">🕌</span>
          <div>
            <h1 className="font-extrabold text-[13px] tracking-tight text-[#3A4D39] line-clamp-1">{database.system_config.nama_tpq || 'LMS TPQ'}</h1>
            <p className="text-[8px] text-[#827C76] tracking-wider uppercase font-black font-mono">Portal Wali Santri</p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="text-right">
            <p className="text-[11px] font-black text-[#4F4A45] flex items-center justify-end gap-0.5 max-w-[120px] truncate">👦 {currentUser.nama_panggilan} <Sparkles size={10} className="text-[#C49141]" /></p>
            <p className="text-[8px] text-[#4F6F52] font-black uppercase tracking-wider">{stats.currentLevel?.nama || 'Iqra'}</p>
          </div>
          
          <button 
            onClick={onLogout}
            title="Keluar"
            className="p-1.5 bg-[#FADAD9] hover:bg-red-200 text-[#9A3B3B] rounded-lg cursor-pointer transition-colors shrink-0"
          >
            <LogOut size={13} />
          </button>
        </div>
      </header>

      {/* Main Scrollable Viewport area */}
      <main className="flex-grow overflow-y-auto p-4 space-y-5 pb-24 scroll-smooth bg-[#FDFBF7]" id="student-main-scroller">
        
        {/* TAB 1: PRIVAT HOME TAB */}
        {activeTab === 'home' && (
          <div className="space-y-6">
            
            {/* Header widgets */}
            <div className="p-6 bg-white rounded-3xl border border-slate-100 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="text-4xl">👦</span>
                <div>
                  <h2 className="text-base font-extrabold text-slate-800">Assalamualaikum, {currentUser.nama_panggilan}!</h2>
                  <p className="text-xs text-slate-500 mt-0.5">Semangat mengaji hari ini ya. Jaga hafalanmu agar senantiasa dekat dengan pancaran ridho Allah SWT.</p>
                </div>
              </div>
              <div className="shrink-0 p-3.5 bg-amber-50/70 border border-amber-150 rounded-2xl text-center select-none">
                <p className="text-[10px] text-amber-800 font-extrabold uppercase">LEVEL BELAJAR SEKARANG</p>
                <p className="text-lg font-black text-slate-800 tracking-tight">{stats.currentLevel?.nama || 'Iqra 1'}</p>
              </div>
            </div>

            {/* KPI statistics cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Presensi */}
              <div className="p-4 bg-white border border-slate-100 rounded-2xl flex items-center gap-3">
                <span className="text-2xl">📅</span>
                <div>
                  <p className="text-[9px] text-slate-400 font-black uppercase">Kehadiran Mengaji</p>
                  <p className="text-sm font-black text-slate-800">{stats.rate}% Kehadiran</p>
                </div>
              </div>

              {/* Doa Hafal */}
              <div className="p-4 bg-white border border-slate-100 rounded-2xl flex items-center gap-3">
                <span className="text-2xl">🙏</span>
                <div>
                  <p className="text-[9px] text-slate-400 font-black uppercase">Berhasil Dihafal</p>
                  <p className="text-sm font-black text-slate-800">
                    {Object.values(memorizedDoas).filter(Boolean).length} Do'a Mandiri
                  </p>
                </div>
              </div>

              {/* Hadist Hafal */}
              <div className="p-4 bg-white border border-slate-100 rounded-2xl flex items-center gap-3">
                <span className="text-2xl">📚</span>
                <div>
                  <p className="text-[9px] text-slate-400 font-black uppercase">Hadits Teladan</p>
                  <p className="text-sm font-black text-slate-800">
                    {Object.values(memorizedHadiths).filter(Boolean).length} Dihafal
                  </p>
                </div>
              </div>
            </div>

            {/* Target Announcements board (Mading) */}
            <div className="space-y-3.5">
              <h3 className="text-xs font-bold text-slate-450 uppercase tracking-wider flex items-center gap-1 text-slate-500">
                <Megaphone size={13} /> 📢 Pengumuman Guru & Pengurus TPQ
              </h3>

              {stats.targetAnnouncements.length === 0 ? (
                <div className="p-8 bg-white border rounded-2xl text-center text-slate-400 text-xs">
                  Tidak ada pengumuman khusus untuk kelasku saat ini.
                </div>
              ) : (
                stats.targetAnnouncements.map(p => (
                  <div key={p.id} className="p-5 bg-gradient-to-r from-emerald-50 to-white border border-emerald-150 rounded-2xl space-y-2 select-none relative">
                    <span className="absolute right-4 top-4 text-[9px] text-slate-400 font-mono">{p.tanggal_mulai}</span>
                    <h4 className="font-extrabold text-slate-850 text-xs text-slate-800">{p.judul}</h4>
                    <p className="text-[11px] text-slate-650 leading-relaxed font-semibold">{p.isi}</p>
                  </div>
                ))
              )}
            </div>

          </div>
        )}

        {/* TAB 2: PRIVAT RAPOR EVALUATIONS */}
        {activeTab === 'rapor' && (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-base font-extrabold text-slate-850">Evaluasi Rapor Perkembangan Santri Digital</h2>
              <p className="text-xs text-slate-500 mt-0.5">Berikut adalah hasil evaluasi resmi belajar Al-Istiqomah.</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-6 font-serif max-w-3xl mx-auto">
              
              {/* Kop */}
              <div className="text-center border-b-2 border-slate-800 pb-4 relative">
                <h3 className="font-sans font-black tracking-tight text-slate-900 text-sm uppercase">LMS TPQ - RAPORT ONLINE</h3>
                <p className="font-sans text-[10px] text-emerald-800 font-extrabold">{database.system_config.nama_tpq.toUpperCase()}</p>
                <p className="font-sans text-[9px] text-slate-450 font-bold">TA: {database.system_config.tahun_ajaran}</p>
              </div>

              {/* Biodata */}
              <div className="grid grid-cols-2 gap-4 text-[10px] font-sans border-b border-slate-100 pb-3">
                <p>NAMA SANTRI: <span className="font-extrabold text-slate-900 uppercase">{currentUser.nama_lengkap}</span></p>
                <p className="text-right">JILID KELAS: <span className="font-black text-emerald-800 font-extrabold uppercase">{stats.currentLevel?.nama}</span></p>
              </div>

              {/* Evaluations */}
              <div className="space-y-4 font-sans text-xs">
                {/* Baca */}
                <div className="p-3 bg-slate-50 border border-slate-150 rounded-xl space-y-1">
                  <div className="flex justify-between font-bold text-slate-650 text-[10px]">
                    <span>1. Kelancaran Membaca (Iqra/Quran)</span>
                    <span className="text-emerald-700 uppercase">{raportCard.baca.kelancaran}</span>
                  </div>
                  <p className="font-extrabold text-slate-800">Kedudukan: {raportCard.baca.posisi}</p>
                  <p className="text-[10px] text-slate-500 italic mt-0.5 leading-snug">"Ustadz: {raportCard.baca.catatan}"</p>
                </div>

                {/* Hafalan */}
                <div className="p-3 bg-slate-50 border border-slate-150 rounded-xl space-y-1">
                  <div className="flex justify-between font-bold text-slate-650 text-[10px]">
                    <span>2. Pencapaian Hafalaan</span>
                    <span className="text-emerald-700 font-bold">{raportCard.hafalan.total} Materi Lulus</span>
                  </div>
                  <p className="font-extrabold text-slate-800">Lancar sempurna tanpa terbata: {raportCard.hafalan.sempurna} Doa/Hadits</p>
                </div>

                {/* Tulis */}
                <div className="p-3 bg-slate-50 border border-slate-150 rounded-xl space-y-1">
                  <div className="flex justify-between font-bold text-slate-650 text-[10px]">
                    <span>3. Menulis Hijaiyah (Imla' / Khot)</span>
                    <span className="text-emerald-700 font-bold">Grade Akhir: {raportCard.tulis.grade}</span>
                  </div>
                  <p className="font-extrabold text-slate-800">Rerata Nilai Evaluasi: {raportCard.tulis.ratarata} dari 100</p>
                </div>

                {/* Praktik */}
                <div className="p-3 bg-slate-50 border border-slate-150 rounded-xl space-y-1">
                  <div className="flex justify-between font-bold text-slate-650 text-[10px]">
                    <span>4. Gerakan Praktik Ibadah</span>
                    <span className="text-emerald-700 uppercase">Tuntas {raportCard.praktik.terpenuhi}/{raportCard.praktik.total_komp} Poin</span>
                  </div>
                  <p className="font-extrabold text-slate-800">Tes Terakhir: Rukun {raportCard.praktik.jenis}</p>
                  <p className="text-[10px] text-slate-500 italic mt-0.5 leading-snug">"Ustadz: {raportCard.praktik.catatan}"</p>
                </div>

                {/* Presensi */}
                <div className="p-3 bg-slate-50 border border-slate-150 rounded-xl flex justify-between items-center bg-emerald-50/20 border-emerald-100">
                  <span className="text-[10px] font-bold text-slate-650 uppercase">Rasio Partisipasi Mengaji:</span>
                  <span className="font-black text-emerald-800 text-sm font-sans">{raportCard.presence.rate}% Rate</span>
                </div>
              </div>

              <div className="text-[9px] text-slate-400 font-sans text-center">
                Raport tervalidasi sertifikat internal LMS TPQ Al-Istiqomah Depok.
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: PRIVAT HAFAL DOA & HADITS */}
        {activeTab === 'kurikulum' && (
          <div className="space-y-6">
            
            {/* Header / switch cards */}
            <div className="flex justify-between items-center border-b border-indigo-50 pb-2">
              <div className="flex gap-1.5 text-xs font-bold text-slate-500">
                <button
                  onClick={() => setKurikulumTab('doa')}
                  className={`px-4 py-2 border rounded-xl cursor-pointer ${kurikulumTab === 'doa' ? 'bg-emerald-700 text-white font-bold border-emerald-800 shadow' : 'bg-slate-50'}`}
                >
                  🙏 Doa Harian
                </button>
                <button
                  onClick={() => setKurikulumTab('hadist')}
                  className={`px-4 py-2 border rounded-xl cursor-pointer ${kurikulumTab === 'hadist' ? 'bg-emerald-700 text-white font-bold border-emerald-800 shadow' : 'bg-slate-50'}`}
                >
                  📜 Hadits Akhlaq
                </button>
              </div>
              <span className="text-[10px] text-slate-400 font-bold font-mono">TANDAI SELESAI UNTUK MEMOTIVASI DIRIMU</span>
            </div>

            {/* DOAS LIST */}
            {kurikulumTab === 'doa' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {database.duas.map(doa => {
                  const isDone = !!memorizedDoas[doa.id];
                  return (
                    <div 
                      key={doa.id} 
                      className={`p-5 rounded-2xl border transition-all relative space-y-3 flex flex-col justify-between ${isDone ? 'bg-emerald-50/40 border-emerald-250 shadow-xs' : 'bg-white border-slate-100 shadow-sm'}`}
                    >
                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-[9px] font-black uppercase text-emerald-800">
                          <span>🙏 Kategori {doa.kategori}</span>
                          {isDone && <span className="text-emerald-700">★ Mumtaz</span>}
                        </div>
                        <h4 className="font-extrabold text-slate-800 text-xs">{doa.judul}</h4>
                        <p className="text-right text-lg text-emerald-950 font-semibold font-serif py-1 leading-relaxed leading-none">{doa.teks_arab}</p>
                        <p className="text-[10px] text-slate-500 italic leading-normal">"{doa.transliterasi}"</p>
                        <p className="text-[10px] text-slate-650 leading-relaxed">Artinya: <span className="font-semibold text-slate-800">{doa.terjemahan}</span></p>
                      </div>

                      <div className="pt-3 border-t border-slate-100/60 flex items-center justify-end">
                        <button
                          onClick={() => handleToggleDoaMemo(doa.id)}
                          className={`px-3 py-1.5 rounded-lg text-[10px] font-black cursor-pointer transition-all uppercase flex items-center gap-1 ${isDone ? 'bg-emerald-600 text-white border-emerald-700' : 'bg-slate-50 hover:bg-slate-100 text-slate-500 border border-slate-150'}`}
                        >
                          <Check size={11} /> {isDone ? 'Sudah Hafal!' : 'Tandai Hafal'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* HADITHS LIST */}
            {kurikulumTab === 'hadist' && (
              <div className="space-y-4">
                {database.hadiths.map(h => {
                  const isDone = !!memorizedHadiths[h.id];
                  return (
                    <div 
                      key={h.id} 
                      className={`p-5 rounded-2xl border transition-all space-y-3 flex flex-col justify-between ${isDone ? 'bg-emerald-50/40 border-emerald-250' : 'bg-white border-slate-100 shadow-sm'}`}
                    >
                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-[9px] font-black text-emerald-800 uppercase font-mono">
                          <span>📜 Sanad Kitab- {h.sumber_kitab}</span>
                          {isDone && <span className="text-emerald-750 font-sans tracking-wider">🟢 Lunas Hafal</span>}
                        </div>
                        <p className="text-right text-lg text-emerald-950 font-semibold font-serif py-1 leading-relaxed leading-none">{h.teks_arab}</p>
                        <p className="text-xs text-slate-800 leading-relaxed font-semibold">Artinya: "{h.terjemahan}"</p>
                        {h.perawi && <p className="text-[9px] text-slate-400 italic">Hadits riwayat: {h.perawi}</p>}
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex items-center justify-end">
                        <button
                          onClick={() => handleToggleHadistMemo(h.id)}
                          className={`px-3 py-1.5 rounded-lg text-[10px] font-black cursor-pointer transition-all uppercase flex items-center gap-1 ${isDone ? 'bg-emerald-600 text-white border-emerald-700' : 'bg-slate-50 hover:bg-slate-100 text-slate-500 border border-slate-150'}`}
                        >
                          <Check size={11} /> {isDone ? 'Sudah Hafal!' : 'Tandai Hafal'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

          </div>
        )}

        {/* TAB 4: PRIVAT CERITA TELADAN READING PANEL */}
        {activeTab === 'cerita' && (
          <div className="space-y-6">
            
            {!selectedStory ? (
              <div className="space-y-4">
                <div className="text-center">
                  <h3 className="text-base font-extrabold text-slate-850">Kumpulan Cerita & Dongeng Teladan Islami</h3>
                  <p className="text-xs text-slate-500">Membaca hikayat kisah mulia nabi dan sahabat untuk menanamkan akhlakul karimah.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {database.cerita_kisahs.map(story => (
                    <div 
                      key={story.id} 
                      onClick={() => setSelectedStory(story)}
                      className="bg-white hover:bg-slate-50 border border-slate-100 rounded-3xl overflow-hidden shadow-xs cursor-pointer select-none transition-all group flex flex-col justify-between"
                    >
                      {story.thumbnail && (
                        <img src={story.thumbnail} alt={story.judul} className="h-36 w-full object-cover shrink-0" referrerPolicy="no-referrer" />
                      )}
                      <div className="p-5 space-y-2">
                        <div className="flex justify-between text-[9px] uppercase font-black text-emerald-800">
                          <span>👦 {story.kategori.replace('_', ' ')}</span>
                          <span className="text-[10px] font-mono">{new Date(story.created_at).toLocaleDateString()}</span>
                        </div>
                        <h3 className="font-extrabold text-slate-800 text-xs leading-snug group-hover:text-emerald-750 transition-colors">{story.judul}</h3>
                        <div className="text-[10px] text-slate-500 leading-relaxed line-clamp-3" dangerouslySetInnerHTML={{ __html: story.konten }} />
                      </div>
                      <div className="px-5 pb-5 pt-2 flex justify-end text-[10px] text-emerald-750 font-black cursor-pointer group-hover:translate-x-1 transition-transform uppercase items-center gap-1.5">
                        Baca Selengkapnya <ChevronRight size={12} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm space-y-4 max-w-2xl mx-auto">
                <button
                  onClick={() => setSelectedStory(null)}
                  className="px-3 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-650 border rounded-xl text-[10px] font-bold cursor-pointer flex items-center gap-1"
                >
                  <ChevronLeft size={13} /> Kembali ke Koleksi Seri
                </button>

                {selectedStory.thumbnail && (
                  <img src={selectedStory.thumbnail} alt={selectedStory.judul} className="w-full h-56 object-cover rounded-2xl" referrerPolicy="no-referrer" />
                )}

                <div className="space-y-1">
                  <span className="px-2.5 py-0.5 bg-emerald-50 border border-emerald-150 rounded text-[9px] font-black uppercase text-emerald-800">{selectedStory.kategori.replace('_', ' ')}</span>
                  <h2 className="text-sm font-black text-slate-800 pt-1 leading-snug font-serif">{selectedStory.judul}</h2>
                  <p className="text-[9px] text-slate-400 font-mono">Diterbitkan oleh guru TPQ pada {new Date(selectedStory.created_at).toLocaleDateString()}</p>
                </div>

                <div className="text-xs text-slate-700 leading-relaxed space-y-3 pt-3 border-t font-serif" dangerouslySetInnerHTML={{ __html: selectedStory.konten }} />
              </div>
            )}

          </div>
        )}

        {/* TAB 5: PRIVAT PRACTICAL SLIDESHOW TUTORIAL */}
        {activeTab === 'praktik' && (
          <div className="space-y-6">
            
            {!selectedGuide ? (
              <div className="space-y-4">
                <div className="text-center">
                  <h3 className="text-base font-extrabold text-slate-850">Laboratorium Praktik Fiqih Ibadah</h3>
                  <p className="text-xs text-slate-500">Pelajari tata cara shalat, berwudhu, serta tayammum secara runut dan benar.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {database.panduan_praktiks.map(guide => (
                    <div 
                      key={guide.id}
                      onClick={() => { setSelectedGuide(guide); setGuideSlideIndex(0); }}
                      className="bg-white hover:bg-slate-50 border border-slate-100 rounded-3xl overflow-hidden shadow-xs cursor-pointer select-none transition-all group flex flex-col h-full justify-between"
                    >
                      {guide.cover_image && (
                        <img src={guide.cover_image} alt={guide.judul} className="h-36 w-full object-cover shrink-0" referrerPolicy="no-referrer" />
                      )}
                      
                      <div className="p-5 space-y-2 flex-grow">
                        <div className="flex justify-between items-center text-[9px] uppercase font-black text-emerald-800">
                          <span>🏃 rukun {guide.jenis_praktik}</span>
                          <span>{guide.langkah.length} Langkah</span>
                        </div>
                        <h3 className="font-extrabold text-slate-800 text-xs leading-snug group-hover:text-emerald-700 transition-colors">{guide.judul}</h3>
                        <p className="text-[10px] text-slate-500 leading-normal line-clamp-3">{guide.deskripsi}</p>
                      </div>

                      <div className="px-5 pb-5 pt-1.5 flex justify-end text-[10px] text-emerald-750 font-black cursor-pointer group-hover:translate-x-1 transition-transform uppercase items-center gap-1">
                        Mulai Praktik <ChevronRight size={12} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-3xl border border-slate-150 p-6 md:p-8 shadow-md max-w-2xl mx-auto space-y-6">
                
                {/* Back Link and Sildes progress values */}
                <div className="flex justify-between items-center bg-slate-50 p-2 border rounded-xl">
                  <button
                    onClick={() => setSelectedGuide(null)}
                    className="text-[10px] font-bold text-slate-650 flex items-center cursor-pointer hover:text-slate-900"
                  >
                    <ChevronLeft size={13} /> Tutup Panduan
                  </button>
                  <span className="px-3 py-0.5 bg-emerald-600 text-white rounded-lg text-[9px] font-black uppercase font-mono">
                    Langkah {guideSlideIndex + 1} dari {selectedGuide.langkah.length}
                  </span>
                </div>

                {/* Cover Guide / Silde Step Card */}
                {(() => {
                  const step = selectedGuide.langkah[guideSlideIndex];
                  if (!step) return null;
                  return (
                    <div className="space-y-5 text-center animate-fade-in select-none">
                      <div className="inline-flex h-12 w-12 bg-emerald-50 border border-emerald-150 rounded-full items-center justify-center text-sm font-black text-emerald-800 font-mono">
                        {step.nomor_urut}
                      </div>

                      <div className="space-y-1.5">
                        <h2 className="text-sm font-black text-slate-800 leading-snug tracking-tight uppercase">{step.judul_langkah}</h2>
                        <div className="w-16 h-0.5 bg-emerald-600 mx-auto rounded-full" />
                      </div>

                      <div className="p-5 bg-gradient-to-tr from-slate-50/70 to-white border border-slate-100 rounded-3xl max-w-md mx-auto">
                        <p className="text-xs text-slate-700 leading-relaxed font-semibold italic">"{step.deskripsi}"</p>
                      </div>
                    </div>
                  );
                })()}

                {/* Silde Carousel Controllers */}
                <div className="pt-4 border-t flex justify-between items-center text-xs">
                  <button
                    onClick={() => setGuideSlideIndex(prev => Math.max(0, prev - 1))}
                    disabled={guideSlideIndex === 0}
                    className={`px-4 py-2 border rounded-xl font-bold cursor-pointer ${guideSlideIndex === 0 ? 'opacity-30 cursor-not-allowed' : 'bg-slate-50'}`}
                  >
                    ◄ Sebelumnya
                  </button>

                  <button
                    onClick={() => {
                      if (guideSlideIndex < selectedGuide.langkah.length - 1) {
                        setGuideSlideIndex(prev => prev + 1);
                      } else {
                        alert("Alhamdulillah, kamu sudah menyelesaikan seluruh rukun gerakan praktik ibadah ini! Selamat melatih di rumah!");
                        setSelectedGuide(null);
                      }
                    }}
                    className="px-5 py-2 bg-emerald-700 text-white border border-emerald-800 font-bold rounded-xl scroll-smooth transition-all shadow shadow-emerald-200 cursor-pointer"
                  >
                    {guideSlideIndex === selectedGuide.langkah.length - 1 ? 'Selesai Belajar ✓' : 'Langkah Selanjutnya ►'}
                  </button>
                </div>

              </div>
            )}

          </div>
        )}

      </main>

      {/* Persistent iOS/Android-style Bottom Navigation Bar */}
      <nav className="absolute bottom-0 left-0 right-0 bg-white border-t border-[#E5E1DA] px-1 py-1.5 flex justify-around items-center z-40 shadow-[0_-4px_16px_rgba(0,0,0,0.03)] h-[68px] shrink-0">
        {([
          { id: 'home', label: 'Home', icon: Home },
          { id: 'rapor', label: 'Rapor', icon: Award },
          { id: 'kurikulum', label: 'Belajar', icon: BookOpen },
          { id: 'cerita', label: 'Kisah', icon: Book },
          { id: 'praktik', label: 'Praktik', icon: Heart }
        ] as const).map(tab => {
          const isActive = activeTab === tab.id;
          const IconComponent = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setSelectedStory(null);
                setSelectedGuide(null);
                // Scroll main back to top on tab swap
                const scroller = document.getElementById('student-main-scroller');
                if (scroller) scroller.scrollTop = 0;
              }}
              className="flex flex-col items-center justify-center flex-1 py-1 px-1 h-full select-none cursor-pointer group transition-all"
            >
              <div className={`p-1.5 rounded-xl transition-all ${isActive ? 'bg-[#4F6F52]/10 text-[#3A4D39]' : 'text-[#827C76] group-hover:text-[#4F4A45]'}`}>
                <IconComponent size={18} className={`transition-transform duration-200 ${isActive ? 'scale-110 stroke-[2.5]' : 'stroke-[2]'}`} />
              </div>
              <span className={`text-[9px] mt-0.5 tracking-tight font-black transition-colors ${isActive ? 'text-[#3A4D39] font-black' : 'text-[#827C76]'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </nav>

    </div>
  );
}
