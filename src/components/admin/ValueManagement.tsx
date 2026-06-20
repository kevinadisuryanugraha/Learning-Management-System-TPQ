/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { User, TPQDatabase, PenilaianBaca, PenilaianHafalan, PenilaianTulis, PenilaianPraktik, KomponenPraktik } from '../../types';
import { BookOpen, Star, PenTool, Flame, Check, HelpCircle, Save, Info } from 'lucide-react';

interface ValueManagementProps {
  database: TPQDatabase;
  onUpdateDatabase: (newDb: TPQDatabase) => void;
  adminId: string;
}

export default function ValueManagement({ database, onUpdateDatabase, adminId }: ValueManagementProps) {
  // Navigation tabs of 4 domains
  const [activeDomain, setActiveDomain] = useState<'baca' | 'hafalan' | 'tulis' | 'praktik'>('baca');

  const activeStudents = database.users.filter(u => u.is_active);

  // Common Selection states
  const [selectedStudentId, setSelectedStudentId] = useState<string>('');
  const [evaluationDate, setEvaluationDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [successMsg, setSuccessMsg] = useState('');

  // Domain 1: Baca
  const [readType, setReadType] = useState<'iqra' | 'alquran' | 'tilawah'>('iqra');
  const [readJuzOrJilid, setReadJuzOrJilid] = useState<number>(1);
  const [readHalamanOrAyat, setReadHalamanOrAyat] = useState<number>(1);
  const [readPosText, setReadPosText] = useState('');
  const [readFluency, setReadFluency] = useState<'lancar' | 'cukup' | 'perlu_latihan'>('lancar');
  const [readTajwidNote, setReadTajwidNote] = useState('');
  const [readGeneralNote, setReadGeneralNote] = useState('');

  // Domain 2: Hafalan
  const [hafalanType, setHafalanType] = useState<'surat' | 'hadist' | 'doa'>('surat');
  const [hafalanItemName, setHafalanItemName] = useState('');
  const [hafalanStatus, setHafalanStatus] = useState<'hafal_sempurna' | 'hafal_dengan_kesalahan' | 'perlu_diulang'>('hafal_sempurna');
  const [hafalanNote, setHafalanNote] = useState('');

  // Domain 3: Tulis
  const [writeMaterial, setWriteMaterial] = useState('');
  const [writeScore, setWriteScore] = useState<number>(80);
  const [writeNote, setWriteNote] = useState('');

  // Domain 4: Praktik
  const [practiceType, setPracticeType] = useState<'wudhu' | 'sholat_fardhu' | 'sholat_sunnah' | 'tayamum' | 'membaca_doa'>('wudhu');
  const [practiceNote, setPracticeNote] = useState('');
  const [practicalChecklist, setPracticalChecklist] = useState<Record<string, boolean>>({});

  // Default checklist components for Wudhu & Sholat
  const wudhuComp = [
    "Niat Wudhu", "Membaca Bismillah", "Membasuh Kedua Telapak Tangan", "Berkumur-kumur",
    "Membasuh/Menghirup Air ke Hidung", "Membasuh Muka", "Membasuh Tangan Kanan hingga Siku",
    "Membasuh Tangan Kiri hingga Siku", "Mengusap Kepala", "Mengusap Kedua Daun Telinga",
    "Membasuh Kaki Kanan hingga Mata Kaki", "Membasuh Kaki Kiri hingga Mata Kaki",
    "Tertib (Berurutan)", "Doa Setelah Wudhu"
  ];

  const sholatComp = [
    "Niat Sholat", "Takbiratul Ihram", "Doa Iftitah", "Membaca Al-Fatihah", "Membaca Surat/Ayat",
    "Ruku' dengan Benar + Membaca Tasbih Ruku", "I'tidal + Doa I'tidal", "Sujud dengan Benar + Membaca Tasbih Sujud",
    "Duduk antara Dua Sujud + Doa", "Tasyahud Awal", "Tasyahud Akhir + Shalawat", "Salam", "Tertib"
  ];

  const generalComp = [
    "Gerakan Sopan & Khusyuk", "Tajwid Makhraj Lafadz", "Urutan Beraturan", "Sempurna Keseluruhan"
  ];

  // Fetch current checklist items based on chosen practice
  const getChecklistArray = () => {
    if (practiceType === 'wudhu') return wudhuComp;
    if (practiceType === 'sholat_fardhu' || practiceType === 'sholat_sunnah') return sholatComp;
    return generalComp;
  };

  const handleToggleChecklist = (item: string) => {
    setPracticalChecklist(prev => ({
      ...prev,
      [item]: !prev[item]
    }));
  };

  // Triggering checklist resets when practiceType changes
  React.useEffect(() => {
    const list = getChecklistArray();
    const clean: Record<string, boolean> = {};
    list.forEach(i => {
      clean[i] = true; // Default all check true to make fast input easy
    });
    setPracticalChecklist(clean);
  }, [practiceType]);

  // Submission handler for valuations
  const handleSaveEvaluation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudentId) {
      alert("Harap pilih salah satu murid terlebih dahulu!");
      return;
    }

    const currentStudentObj = activeStudents.find(s => s.id === selectedStudentId);
    if (!currentStudentObj) return;

    if (activeDomain === 'baca') {
      const pBaca: PenilaianBaca = {
        id: `read_${Date.now()}`,
        user_id: selectedStudentId,
        admin_id: adminId,
        tanggal: evaluationDate,
        jenis_bacaan: readType,
        jilid_juz: readJuzOrJilid,
        halaman_ayat: readHalamanOrAyat,
        keterangan_posisi: readPosText || `${readType === 'iqra' ? 'Jilid ' + readJuzOrJilid + ' Hlm ' + readHalamanOrAyat : 'Juz ' + readJuzOrJilid}`,
        kelancaran: readFluency,
        catatan_tajwid: readTajwidNote,
        catatan_umum: readGeneralNote,
        created_at: new Date().toISOString()
      };

      onUpdateDatabase({
        ...database,
        penilaian_bacas: [...database.penilaian_bacas, pBaca]
      });

      setSuccessMsg(`Berhasil menambahkan evaluasi BACA untuk murid ${currentStudentObj.nama_panggilan}!`);
    } 
    else if (activeDomain === 'hafalan') {
      if (!hafalanItemName) {
        alert("Nama surat/item hafalan wajib ditulis!");
        return;
      }
      const pHafalan: PenilaianHafalan = {
        id: `haf_${Date.now()}`,
        user_id: selectedStudentId,
        admin_id: adminId,
        tanggal: evaluationDate,
        jenis_hafalan: hafalanType,
        nama_item: hafalanItemName,
        status: hafalanStatus,
        catatan: hafalanNote,
        created_at: new Date().toISOString()
      };

      onUpdateDatabase({
        ...database,
        penilaian_hafalans: [...database.penilaian_hafalans, pHafalan]
      });

      setSuccessMsg(`Berhasil menambahkan penilaian HAFALAN [${hafalanItemName}] untuk ${currentStudentObj.nama_panggilan}!`);
      setHafalanItemName('');
    } 
    else if (activeDomain === 'tulis') {
      if (!writeMaterial) {
        alert("Materi menulis wajib diisi!");
        return;
      }
      let grade: 'A' | 'B' | 'C' | 'D' = 'C';
      if (writeScore >= 90) grade = 'A';
      else if (writeScore >= 75) grade = 'B';
      else if (writeScore >= 60) grade = 'C';
      else grade = 'D';

      const pTulis: PenilaianTulis = {
        id: `write_${Date.now()}`,
        user_id: selectedStudentId,
        admin_id: adminId,
        tanggal: evaluationDate,
        materi: writeMaterial,
        nilai: writeScore,
        grade,
        catatan: writeNote,
        created_at: new Date().toISOString()
      };

      onUpdateDatabase({
        ...database,
        penilaian_tulises: [...database.penilaian_tulises, pTulis]
      });

      setSuccessMsg(`Berhasil menyimpan nilai TULIS [${writeScore} - ${grade}] untuk ${currentStudentObj.nama_panggilan}!`);
      setWriteMaterial('');
      setWriteNote('');
    } 
    else if (activeDomain === 'praktik') {
      const compsArray: KomponenPraktik[] = getChecklistArray().map(name => ({
        nama_komponen: name,
        is_terpenuhi: !!practicalChecklist[name]
      }));

      const pPraktik: PenilaianPraktik = {
        id: `prac_${Date.now()}`,
        user_id: selectedStudentId,
        admin_id: adminId,
        tanggal: evaluationDate,
        jenis_praktik: practiceType,
        catatan: practiceNote,
        komponen: compsArray,
        created_at: new Date().toISOString()
      };

      onUpdateDatabase({
        ...database,
        penilaian_praktiks: [...database.penilaian_praktiks, pPraktik]
      });

      // hitung total terpenuhi
      const terpenuhi = compsArray.filter(c => c.is_terpenuhi).length;
      setSuccessMsg(`Berhasil menyimpan penilaian PRAKTIK [${practiceType}] (${terpenuhi}/${compsArray.length} komponen) untuk ${currentStudentObj.nama_panggilan}!`);
      setPracticeNote('');
    }

    setTimeout(() => setSuccessMsg(''), 5500);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold font-sans tracking-tight text-slate-800">Evaluasi & Input Penilaian Santri</h1>
        <p className="text-xs text-slate-500 mt-1">Gunakan panel ini untuk menginput progress santri hari ini dalam 4 domain kompetensi utama.</p>
      </div>

      {/* Domain Tabs bar */}
      <div className="flex border-b border-slate-200">
        <button
          onClick={() => { setActiveDomain('baca'); setSuccessMsg(''); }}
          className={`px-4.5 py-3 text-xs font-bold flex items-center gap-2 border-b-2 transition-all cursor-pointer ${activeDomain === 'baca' ? 'border-emerald-600 text-emerald-800' : 'border-transparent text-slate-400 hover:text-slate-650'}`}
        >
          <BookOpen size={15} /> 1. Kelancaran Baca (Iqra/Quran)
        </button>
        <button
          onClick={() => { setActiveDomain('hafalan'); setSuccessMsg(''); }}
          className={`px-4.5 py-3 text-xs font-bold flex items-center gap-2 border-b-2 transition-all cursor-pointer ${activeDomain === 'hafalan' ? 'border-emerald-600 text-emerald-800' : 'border-transparent text-slate-400 hover:text-slate-650'}`}
        >
          <Star size={15} /> 2. Hafalan Surat/Doa
        </button>
        <button
          onClick={() => { setActiveDomain('tulis'); setSuccessMsg(''); }}
          className={`px-4.5 py-3 text-xs font-bold flex items-center gap-2 border-b-2 transition-all cursor-pointer ${activeDomain === 'tulis' ? 'border-emerald-600 text-emerald-800' : 'border-transparent text-slate-400 hover:text-slate-650'}`}
        >
          <PenTool size={15} /> 3. Menulis Hijaiyah (Imla')
        </button>
        <button
          onClick={() => { setActiveDomain('praktik'); setSuccessMsg(''); }}
          className={`px-4.5 py-3 text-xs font-bold flex items-center gap-2 border-b-2 transition-all cursor-pointer ${activeDomain === 'praktik' ? 'border-emerald-600 text-emerald-800' : 'border-transparent text-slate-400 hover:text-slate-650'}`}
        >
          <Flame size={15} /> 4. Praktik Bersuci/Sholat
        </button>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-50 border-l-4 border-emerald-500 rounded-xl text-emerald-800 text-xs font-semibold flex items-center gap-1.5">
          <Check size={16} /> {successMsg}
        </div>
      )}

      {/* Main Dual Grid Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Form Panel - 2 Cols */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-5">
            
            {/* Common Student Selectors */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-b border-slate-50 pb-4">
              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1.5">Pilih Murid Yang Dinilai</label>
                <select
                  className="w-full px-4 py-2 bg-slate-50 text-slate-800 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white text-xs font-semibold"
                  value={selectedStudentId}
                  onChange={e => setSelectedStudentId(e.target.value)}
                >
                  <option value="">-- Pilih Salah Satu Santri --</option>
                  {activeStudents.map(student => (
                    <option key={student.id} value={student.id}>
                      👦 {student.nama_lengkap} (Jilid: {database.levels.find(l => l.id === student.current_level_id)?.nama})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1.5">Tanggal Penilaian</label>
                <input
                  type="date"
                  className="w-full px-4 py-2 bg-slate-50 text-slate-800 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:bg-white text-xs font-bold"
                  value={evaluationDate}
                  onChange={e => setEvaluationDate(e.target.value)}
                />
              </div>
            </div>

            {/* DOMAIN FORM 1: BACA */}
            {activeDomain === 'baca' && (
              <form onSubmit={handleSaveEvaluation} className="space-y-4 text-xs font-semibold">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Jenis Bacaan</label>
                    <select
                      className="w-full px-4 py-2 bg-slate-50 text-slate-800 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
                      value={readType}
                      onChange={e => setReadType(e.target.value as any)}
                    >
                      <option value="iqra">Iqra (Jilid)</option>
                      <option value="alquran">Al-Qur'an (Mushaf)</option>
                      <option value="tilawah">Tilawah Gembira</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">
                      {readType === 'iqra' ? 'Pilih Jilid' : 'Pilih Juz (1-30)'}
                    </label>
                    <select
                      className="w-full px-4 py-2 bg-slate-50 text-slate-800 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white font-mono"
                      value={readJuzOrJilid}
                      onChange={e => setReadJuzOrJilid(Number(e.target.value))}
                    >
                      {Array.from({ length: readType === 'iqra' ? 6 : 30 }, (_, i) => i + 1).map(num => (
                        <option key={num} value={num}>
                          {readType === 'iqra' ? `Iqra Jilid ${num}` : `Juz ${num}`}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">
                      {readType === 'iqra' ? 'Halaman' : 'Nomor Ayat Selekta'}
                    </label>
                    <input
                      type="number"
                      min={1}
                      className="w-full px-4 py-2 bg-slate-50 text-slate-800 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white text-center font-mono"
                      value={readHalamanOrAyat}
                      onChange={e => setReadHalamanOrAyat(Number(e.target.value))}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Posisi Surat & Nama Ayat (Opsional)</label>
                  <input
                    type="text"
                    placeholder="Misal: Al-Baqarah ayat 1-10, atau Jilid 4 hlm 22"
                    className="w-full px-4 py-2.5 bg-slate-50 text-slate-800 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
                    value={readPosText}
                    onChange={e => setReadPosText(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1.5">Tingkat Kelancaran</label>
                  <div className="flex gap-2">
                    {(['lancar', 'cukup', 'perlu_latihan'] as const).map(f => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setReadFluency(f)}
                        className={`px-4 py-2 border rounded-xl font-bold uppercase cursor-pointer text-[10px] flex-1 ${readFluency === f ? 'bg-emerald-600 border-emerald-700 text-white' : 'bg-slate-50 text-slate-500 border-slate-200'}`}
                      >
                        {f === 'lancar' ? '🔊 Lancar' : f === 'cukup' ? '🔉 Cukup' : '🔇 Perlu Latihan'}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Catatan Tajwid / Makhraj Khusus</label>
                  <textarea
                    rows={2}
                    placeholder="Contoh: Kurang mendengung pada Ghunnah musyaddadah..."
                    className="w-full px-4 py-2 bg-slate-50 text-slate-800 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white text-xs"
                    value={readTajwidNote}
                    onChange={e => setReadTajwidNote(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Catatan Motivasi Umum</label>
                  <textarea
                    rows={2}
                    placeholder="Contoh: Hebat, besok siap naik ke halaman berikutnya!"
                    className="w-full px-4 py-2 bg-slate-50 text-slate-800 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white text-xs"
                    value={readGeneralNote}
                    onChange={e => setReadGeneralNote(e.target.value)}
                  />
                </div>

                <div className="pt-2 border-t border-slate-50 flex justify-end">
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-emerald-750 hover:bg-emerald-850 text-white rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer shadow-sm shadow-emerald-50 transition-all font-sans"
                  >
                    <Save size={14} /> Simpan Penilaian Bacaan
                  </button>
                </div>
              </form>
            )}

            {/* DOMAIN FORM 2: HAFALAN */}
            {activeDomain === 'hafalan' && (
              <form onSubmit={handleSaveEvaluation} className="space-y-4 text-xs font-semibold">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Kategori Hafalan</label>
                    <select
                      className="w-full px-4 py-2 bg-slate-50 text-slate-800 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
                      value={hafalanType}
                      onChange={e => setHafalanType(e.target.value as any)}
                    >
                      <option value="surat">Surat Pendek (Juz Amma)</option>
                      <option value="doa">Doa Pendidikan</option>
                      <option value="hadist">Hadits Adab Akhlaq</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Tulis Nama Item Hafalan</label>
                    <input
                      type="text"
                      placeholder="Contoh: QS Al-Ikhlas, Doa Belajar, Hadist Kebersihan..."
                      className="w-full px-4 py-2 bg-slate-50 text-slate-800 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
                      value={hafalanItemName}
                      onChange={e => setHafalanItemName(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1.5">Status Kematangan Hafalan</label>
                  <div className="flex gap-2">
                    {(['hafal_sempurna', 'hafal_dengan_kesalahan', 'perlu_diulang'] as const).map(s => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setHafalanStatus(s)}
                        className={`px-3 py-2 border rounded-xl font-bold uppercase cursor-pointer text-[9px] flex-1 ${hafalanStatus === s ? 'bg-emerald-600 border-emerald-700 text-white' : 'bg-slate-50 text-slate-500 border-slate-200'}`}
                      >
                        {s === 'hafal_sempurna' ? '🟢 Mumtaz (Lancar)' : s === 'hafal_dengan_kesalahan' ? '🟡 Cukup (Ada Salah)' : '🔴 Perlu Diulang'}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Catatan koreksi / Detail ayat salah</label>
                  <textarea
                    rows={3}
                    placeholder="Contoh: Lancar, ada keraguan tipis pada ayat ke-3..."
                    className="w-full px-4 py-2 bg-slate-50 text-slate-800 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white text-xs"
                    value={hafalanNote}
                    onChange={e => setHafalanNote(e.target.value)}
                  />
                </div>

                <div className="pt-2 border-t border-slate-50 flex justify-end">
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-emerald-750 hover:bg-emerald-850 text-white rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer shadow-sm shadow-emerald-50 transition-all font-sans"
                  >
                    <Save size={14} /> Simpan Evaluasi Hafalan
                  </button>
                </div>
              </form>
            )}

            {/* DOMAIN FORM 3: TULIS */}
            {activeDomain === 'tulis' && (
              <form onSubmit={handleSaveEvaluation} className="space-y-4 text-xs font-semibold">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Materi / Tugas Tulis Kaligrafi</label>
                    <input
                      type="text"
                      placeholder="Contoh: Menyalin QS Al-Falaq ayat 1-5, atau Huruf Alif bersambung"
                      className="w-full px-4 py-2 bg-slate-50 text-slate-800 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
                      value={writeMaterial}
                      onChange={e => setWriteMaterial(e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Nilai Mandiri (0-100)</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min={0}
                        max={100}
                        className="w-full px-4 py-2 bg-slate-50 text-slate-800 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white text-center font-mono font-bold font-sans text-sm"
                        value={writeScore}
                        onChange={e => setWriteScore(Number(e.target.value))}
                      />
                      <span className="font-bold text-emerald-800 bg-emerald-50 border border-emerald-100 text-xs px-3 py-2 rounded-xl">
                        Grade: {writeScore >= 90 ? 'A' : writeScore >= 75 ? 'B' : writeScore >= 60 ? 'C' : 'D'}
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Ulasan detail kualitas garis khot / kerapihan</label>
                  <textarea
                    rows={3}
                    placeholder="Contoh: Kerapihan garis luar biasa, sayangnya peletakan harakat tanwin terbalik..."
                    className="w-full px-4 py-2 bg-slate-50 text-slate-800 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white text-xs"
                    value={writeNote}
                    onChange={e => setWriteNote(e.target.value)}
                  />
                </div>

                <div className="pt-2 border-t border-slate-50 flex justify-end">
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-emerald-750 hover:bg-emerald-850 text-white rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer shadow-sm shadow-emerald-50 transition-all font-sans"
                  >
                    <Save size={14} /> Simpan Penilaian Tulis
                  </button>
                </div>
              </form>
            )}

            {/* DOMAIN FORM 4: PRAKTIK */}
            {activeDomain === 'praktik' && (
              <form onSubmit={handleSaveEvaluation} className="space-y-4 text-xs font-semibold">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Kategori Praktik Ibadah</label>
                  <select
                    className="w-full px-4 py-2 bg-slate-50 text-slate-800 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
                    value={practiceType}
                    onChange={e => setPracticeType(e.target.value as any)}
                  >
                    <option value="wudhu">🔑 Fiqh Wudhu & Bersuci</option>
                    <option value="sholat_fardhu">🕋 Sholat Fardhu (Subuh, Luhur, dsb)</option>
                    <option value="sholat_sunnah">🕌 Sholat Sunnah (Duha, Tahajud)</option>
                    <option value="tayamum">⛰️ Bersuci Tayamum (Darurat)</option>
                    <option value="membaca_doa">📿 Adab Berdoa Sempurna</option>
                  </select>
                </div>

                {/* Practical Checklist component */}
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-550 mb-2 flex items-center gap-1">
                    <span>📝</span> Checklist Komponen Rukun Fiqih ({getChecklistArray().length} Poin)
                  </label>
                  
                  <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100 max-h-56 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-2">
                    {getChecklistArray().map(compName => (
                      <label 
                        key={compName} 
                        className={`flex items-center gap-2.5 p-2 bg-white hover:bg-emerald-50 rounded-lg border cursor-pointer select-none border-slate-100 text-[10px] transition-all font-sans ${practicalChecklist[compName] ? 'text-slate-800 font-bold border-emerald-50' : 'text-slate-400 font-normal border-transparent'}`}
                      >
                        <input
                          type="checkbox"
                          className="h-4 w-4 accent-emerald-600 rounded cursor-pointer"
                          checked={!!practicalChecklist[compName]}
                          onChange={() => handleToggleChecklist(compName)}
                        />
                        <span>{compName}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Evaluasi draf rukun gerakan / bacaan rukun</label>
                  <textarea
                    rows={2}
                    placeholder="Contoh: Gerakan takbiratul ihram sudah tepat, tetapi gerakan sujud hidungnya belum nempel matras..."
                    className="w-full px-4 py-2 bg-slate-50 text-slate-800 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white text-xs"
                    value={practiceNote}
                    onChange={e => setPracticeNote(e.target.value)}
                  />
                </div>

                <div className="pt-2 border-t border-slate-50 flex justify-end">
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-emerald-750 hover:bg-emerald-850 text-white rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer shadow-sm shadow-emerald-50 transition-all font-sans"
                  >
                    <Save size={14} /> Simpan Penilaian Praktik
                  </button>
                </div>
              </form>
            )}
            
          </div>
        </div>

        {/* Right Info Board & History list - 1 Col */}
        <div className="lg:col-span-1">
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-4 sticky top-4">
            <h3 className="font-bold text-xs text-slate-850 uppercase tracking-widest border-b border-slate-100 pb-2 flex items-center gap-1.5 text-slate-800">
              <Info size={14} className="text-slate-450 text-slate-500" /> Riwayat Progress Santri
            </h3>

            {selectedStudentId ? (
              <div className="space-y-4 text-xs font-medium">
                {/* Profile Widget */}
                <div className="p-3 bg-slate-50 rounded-xl text-center">
                  <span className="text-2xl">👦</span>
                  <p className="font-black text-slate-800 mt-1">
                    {database.users.find(u => u.id === selectedStudentId)?.nama_lengkap}
                  </p>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    Level Penempatan: {database.levels.find(l => l.id === database.users.find(u => u.id === selectedStudentId)?.current_level_id)?.nama}
                  </p>
                </div>

                {/* Baca history */}
                <div className="space-y-2">
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">🗓️ 3 Evaluasi Terbaru (Semua Domain)</p>
                  
                  {/* Join and merge the histories to find top 3 recent evaluations */}
                  {(() => {
                    const rBacas = database.penilaian_bacas.filter(v => v.user_id === selectedStudentId).map(v => ({ ...v, typeLabel: "📖 BACA" }));
                    const rHafalans = database.penilaian_hafalans.filter(v => v.user_id === selectedStudentId).map(v => ({ ...v, typeLabel: "⭐ HAFALAN", jilid_juz: undefined, keterangan_posisi: v.nama_item, kelancaran: v.status }));
                    const rTulises = database.penilaian_tulises.filter(v => v.user_id === selectedStudentId).map(v => ({ ...v, typeLabel: "✍️ TULIS", jilid_juz: undefined, keterangan_posisi: v.materi, kelancaran: `Nilai: ${v.nilai} (${v.grade})` }));
                    const rPraktiks = database.penilaian_praktiks.filter(v => v.user_id === selectedStudentId).map(v => ({ ...v, typeLabel: "🏃 PRAKTIK", jilid_juz: undefined, keterangan_posisi: v.jenis_praktik, kelancaran: `Terpenuhi: ${v.komponen.filter(c => c.is_terpenuhi).length}/${v.komponen.length}` }));

                    const combined = [...rBacas, ...rHafalans, ...rTulises, ...rPraktiks]
                      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
                      .slice(0, 3);

                    if (combined.length === 0) {
                      return <p className="text-[10px] text-slate-400 italic text-center py-2">Belum ada riwayat penilaian dinamis.</p>;
                    }

                    return combined.map((ev: any, i) => (
                      <div key={i} className="p-2.5 bg-slate-50 hover:bg-slate-100 rounded-lg border border-slate-100 transition-colors">
                        <div className="flex justify-between font-bold text-[10px] mb-1">
                          <span className="text-emerald-800 font-black">{ev.typeLabel}</span>
                          <span className="text-slate-400 font-normal">{ev.tanggal}</span>
                        </div>
                        <p className="font-bold text-slate-800">{ev.keterangan_posisi}</p>
                        <p className="text-[9px] text-slate-500 font-bold mt-0.5">Status: <span className="text-emerald-700 font-black uppercase">{ev.kelancaran}</span></p>
                        {ev.catatan_tajwid && <p className="text-[9px] text-slate-500 italic mt-0.5 font-sans leading-tight">"Tajwid: {ev.catatan_tajwid}"</p>}
                        {ev.catatan_umum && <p className="text-[9px] text-slate-500 italic font-sans leading-tight">"Motivasi: {ev.catatan_umum}"</p>}
                        {ev.catatan && !ev.catatan_tajwid && <p className="text-[9px] text-slate-500 italic font-sans leading-tight">"Evaluasi: {ev.catatan}"</p>}
                      </div>
                    ));
                  })()}
                </div>
              </div>
            ) : (
              <div className="py-8 text-center text-slate-400">
                <p className="text-[11px]">Silakan pilih salah satu nama murid di panel samping kiri terlebih dahulu untuk melihat grafik riwayat evaluasinya.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
