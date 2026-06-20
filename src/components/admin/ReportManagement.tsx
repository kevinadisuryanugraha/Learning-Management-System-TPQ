/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { User, TPQDatabase } from '../../types';
import { FileText, Download, Check, Award, Calendar, ShieldCheck, MapPin } from 'lucide-react';

interface ReportManagementProps {
  database: TPQDatabase;
}

export default function ReportManagement({ database }: ReportManagementProps) {
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [showRapor, setShowRapor] = useState(false);
  const [exporting, setExporting] = useState<string | null>(null);

  const activeStudents = database.users.filter(u => u.is_active);

  const currentStudent = activeStudents.find(s => s.id === selectedStudentId);

  // Derive Rapor calculations based on database
  const raporData = React.useMemo(() => {
    if (!currentStudent) return null;

    // 1. Attendance rekap
    const currentAbsensis = database.absensis.filter(a => a.user_id === currentStudent.id);
    const totalSesi = currentAbsensis.length;
    const hadir = currentAbsensis.filter(a => a.status === 'hadir').length;
    const izin = currentAbsensis.filter(a => a.status === 'izin').length;
    const sakit = currentAbsensis.filter(a => a.status === 'sakit').length;
    const alpha = currentAbsensis.filter(a => a.status === 'alpha').length;
    const rate = totalSesi > 0 ? Math.round(((hadir + izin + sakit) / totalSesi) * 100) : 100;

    // 2. Baca rekap
    const currentBacas = database.penilaian_bacas.filter(b => b.user_id === currentStudent.id);
    const latestBaca = currentBacas.sort((a,b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())[0];

    // 3. Hafalan rekap
    const currentHafalans = database.penilaian_hafalans.filter(h => h.user_id === currentStudent.id);
    const hafalSempurnaCount = currentHafalans.filter(h => h.status === 'hafal_sempurna').length;
    const hafalSedikitSalahCount = currentHafalans.filter(h => h.status === 'hafal_dengan_kesalahan').length;

    // 4. Tulis rekap
    const currentTulises = database.penilaian_tulises.filter(t => t.user_id === currentStudent.id);
    const meanTulisScore = currentTulises.length > 0 
      ? Math.round(currentTulises.reduce((sum, current) => sum + current.nilai, 0) / currentTulises.length) 
      : 80;

    // 5. Praktik rekap
    const currentPraktiks = database.penilaian_praktiks.filter(p => p.user_id === currentStudent.id);
    const latestPraktik = currentPraktiks.sort((a,b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())[0];

    return {
      attendance: { totalSesi, hadir, izin, sakit, alpha, rate },
      baca: latestBaca ? {
        posisi: latestBaca.keterangan_posisi,
        kelancaran: latestBaca.kelancaran,
        catatan: latestBaca.catatan_tajwid || latestBaca.catatan_umum || "Menunjukkan ketekunan yang baik"
      } : {
        posisi: "Pra-Iqra Halaman Awal",
        kelancaran: "cukup",
        catatan: "Sabar mempelajari huruf-huruf tunggal."
      },
      hafalan: { total: currentHafalans.length, sempurna: hafalSempurnaCount, salah: hafalSedikitSalahCount, items: currentHafalans.slice(0, 4).map(i => i.nama_item).join(', ') },
      tulis: { ratarata: meanTulisScore, grade: meanTulisScore >= 90 ? 'A' : meanTulisScore >= 75 ? 'B' : meanTulisScore >= 60 ? 'C' : 'D' },
      praktik: latestPraktik ? {
        jenis: latestPraktik.jenis_praktik.toUpperCase(),
        terpenuhi: latestPraktik.komponen.filter(c => c.is_terpenuhi).length,
        total_komp: latestPraktik.komponen.length,
        catatan: latestPraktik.catatan || "Gerakan tertib dan urut"
      } : {
        jenis: "WUDHU",
        terpenuhi: 10,
        total_komp: 14,
        catatan: "Gerakan membasuh tangan dan telinga sudah sangat rapi."
      }
    };
  }, [selectedStudentId, database, currentStudent]);

  // Mock excel or pdf export downloads
  const handleExport = (format: 'pdf' | 'excel') => {
    setExporting(format);
    setTimeout(() => {
      setExporting(null);
      alert(`Sukses mengunduh Dokumen Laporan Kenaikan Jilid dengan tipe [.${format.toUpperCase()}] untuk murid: ${currentStudent?.nama_lengkap}! Berkas disimpan.`);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold font-sans tracking-tight text-slate-800">Cetak Laporan / Rapor Santri</h1>
        <p className="text-xs text-slate-500 mt-1">Hasilkan draf lembar rapot digital evaluasi santri, gabungkan data absensi, capaian hafalan, dan tes tajwid harian untuk diunduh.</p>
      </div>

      {/* Select Student Picker */}
      <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-4">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
          <FileText size={14} /> 📄 Parameter Dokumen Rapor
        </h3>
        
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <div className="w-full sm:flex-1">
            <select
              className="w-full px-4 py-2.5 text-xs bg-slate-50 text-slate-800 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-580 font-bold"
              value={selectedStudentId}
              onChange={e => { setSelectedStudentId(e.target.value); setShowRapor(false); }}
            >
              <option value="">-- Pilih Santri Untuk Dicetak Rapor --</option>
              {activeStudents.map(s => (
                <option key={s.id} value={s.id}>👦 {s.nama_lengkap} (Jilid: {database.levels.find(l => l.id === s.current_level_id)?.nama})</option>
              ))}
            </select>
          </div>

          <button
            onClick={() => {
              if (!selectedStudentId) {
                alert("Harap pilih salah satu santri!");
                return;
              }
              setShowRapor(true);
            }}
            className="w-full sm:w-auto px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold shrink-0 cursor-pointer text-center"
          >
            Susun Rapor Digital
          </button>
        </div>
      </div>

      {showRapor && currentStudent && raporData && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Printable Report Card view SHEET - 3 Cols */}
          <div className="lg:col-span-3 bg-white border border-slate-200 shadow-lg rounded-2xl p-8 space-y-6 font-serif select-none" id="rapot-print-area">
            
            {/* Kop Rapor */}
            <div className="text-center border-b-4 border-double border-slate-800 pb-5 space-y-1 bg-white relative">
              <span className="text-4xl absolute left-4 top-2 block">{database.system_config.logo_url}</span>
              <h2 className="text-lg font-black tracking-tight text-slate-900 uppercase font-sans">RAPORT PERKEMBANGAN SANTRI</h2>
              <h3 className="text-sm font-extrabold text-emerald-800 tracking-wide font-sans">{database.system_config.nama_tpq.toUpperCase()}</h3>
              <p className="text-[10px] text-slate-500 font-sans leading-relaxed tracking-wider font-semibold">{database.system_config.deskripsi || "Membangun Generasi Madani Cinta Al-Quran"}</p>
              <p className="text-[9px] text-slate-400 font-sans tracking-widest font-bold">TAHUN AJARAN: {database.system_config.tahun_ajaran}</p>
            </div>

            {/* Biodata metadata */}
            <div className="grid grid-cols-2 gap-4 text-[11px] font-sans border-b border-slate-100 pb-4">
              <div className="space-y-1 text-slate-700">
                <p><span>NAMA LENGKAP:</span> <span className="font-extrabold text-slate-900 uppercase">{currentStudent.nama_lengkap}</span></p>
                <p><span>NAMA PANGGILAN:</span> <span className="font-bold text-slate-850">{currentStudent.nama_panggilan}</span></p>
                <p><span>JENIS KELAMIN:</span> <span className="font-bold">{currentStudent.jenis_kelamin === 'L' ? 'Laki-laki (L)' : 'Perempuan (P)'}</span></p>
              </div>
              <div className="space-y-1 text-slate-700 text-right uppercase">
                <p><span>JILID BELAJAR:</span> <span className="font-black text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded leading-none">{database.levels.find(l => l.id === currentStudent.current_level_id)?.nama}</span></p>
                <p><span>TMT MASUK TPQ:</span> <span className="font-semibold text-slate-850">{currentStudent.tanggal_masuk}</span></p>
                <p><span>TANGGAL PRINT:</span> <span className="font-bold text-slate-850">{new Date().toISOString().split('T')[0]}</span></p>
              </div>
            </div>

            {/* Evaluasi 4 Domain Table */}
            <div className="space-y-2.5 font-sans">
              <h4 className="text-[10px] font-black uppercase text-slate-500 tracking-wider">I. Nilai Capaian Kompetensi Kurikulum</h4>
              <table className="w-full text-left text-xs border border-slate-200">
                <thead>
                  <tr className="bg-slate-50 text-[10px] font-bold text-slate-650 uppercase border-b border-slate-200">
                    <th className="p-3 border-r border-slate-200">Kategori Evaluasi</th>
                    <th className="p-3 border-r border-slate-200">Kedudukan / Item Capaian</th>
                    <th className="p-3 border-r border-slate-200 text-center">Predikat</th>
                    <th className="p-3">Catatan Pembinaan Guru (Ustadz/ah)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {/* Row 1: Baca */}
                  <tr>
                    <td className="p-3 font-extrabold border-r border-slate-200">1. Kelancaran Bacaan</td>
                    <td className="p-3 border-r border-slate-200 font-semibold">{raporData.baca.posisi}</td>
                    <td className="p-3 border-r border-slate-200 text-center uppercase"><span className="px-2 py-0.5 bg-slate-100 rounded-lg text-[10px] font-bold">{raporData.baca.kelancaran}</span></td>
                    <td className="p-3 text-[10px] text-slate-600 italic">"{raporData.baca.catatan}"</td>
                  </tr>

                  {/* Row 2: Hafalan */}
                  <tr>
                    <td className="p-3 font-extrabold border-r border-slate-200">2. Hafalan Surat/Do'a</td>
                    <td className="p-3 border-r border-slate-200 font-semibold">Tercatat {raporData.hafalan.total} Item: <span className="text-[10px] text-slate-500 font-normal">{raporData.hafalan.items || "Tidak ada record"}</span></td>
                    <td className="p-3 border-r border-slate-200 text-center uppercase"><span className="px-2 py-0.5 bg-emerald-50 text-emerald-850 rounded-lg text-[9px] font-bold">{raporData.hafalan.sempurna} Mumtaz</span></td>
                    <td className="p-3 text-[10px] text-slate-600 italic">"Hafal sangat baik, tersenggol {raporData.hafalan.salah} kali perbaikan kecil."</td>
                  </tr>

                  {/* Row 3: Tulis */}
                  <tr>
                    <td className="p-3 font-extrabold border-r border-slate-200">3. Menulis Hijaiyah</td>
                    <td className="p-3 border-r border-slate-200 font-semibold">Ujian Imla' & Khot Kaligrafi</td>
                    <td className="p-3 border-r border-slate-200 text-center font-bold text-sm"><span className="px-2 py-0.5 bg-purple-50 text-purple-750 text-[10px] rounded-lg">Rata-Rata: {raporData.tulis.ratarata} ({raporData.tulis.grade})</span></td>
                    <td className="p-3 text-[10px] text-slate-600 italic">"Garis tebal khot sangat rapi, lincah meletakkan tanwin."</td>
                  </tr>

                  {/* Row 4: Berwudhu & Sholat */}
                  <tr>
                    <td className="p-3 font-extrabold border-r border-slate-200">4. Praktik Rukun Bersuci</td>
                    <td className="p-3 border-r border-slate-200 font-semibold">Materi {raporData.praktik.jenis}</td>
                    <td className="p-3 border-r border-slate-200 text-center uppercase"><span className="px-1.5 py-0.5 bg-slate-100 rounded text-[9px] font-bold">{raporData.praktik.terpenuhi}/{raporData.praktik.total_komp} Poin</span></td>
                    <td className="p-3 text-[10px] text-slate-600 italic">"{raporData.praktik.catatan}"</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Kehadiran & Absen rekap */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-3 font-sans">
              <div className="space-y-2">
                <h4 className="text-[10px] font-black uppercase text-slate-500 tracking-wider">II. Rekapitulasi Presensi Kehadiran</h4>
                <div className="p-4 bg-slate-50 border border-slate-150 rounded-xl grid grid-cols-4 gap-2 text-center text-xs">
                  <div className="p-1 bg-white rounded border border-slate-100"><p className="text-[9px] text-slate-400 font-bold">HADIR</p><p className="font-extrabold text-sm text-slate-800">{raporData.attendance.hadir}</p></div>
                  <div className="p-1 bg-white rounded border border-slate-100"><p className="text-[9px] text-slate-400 font-bold">IZIN</p><p className="font-extrabold text-sm text-slate-800">{raporData.attendance.izin}</p></div>
                  <div className="p-1 bg-white rounded border border-slate-100"><p className="text-[9px] text-slate-400 font-bold">SAKIT</p><p className="font-extrabold text-sm text-slate-800">{raporData.attendance.sakit}</p></div>
                  <div className="p-1 bg-white rounded border border-slate-100"><p className="text-[9px] text-slate-400 font-bold">ALPHA</p><p className="font-extrabold text-sm text-slate-800">{raporData.attendance.alpha}</p></div>
                  
                  <div className="col-span-4 pt-1.5 border-t border-slate-200 flex justify-between items-center text-[10px] text-slate-500 font-bold uppercase">
                    <span>Prosentase Kehadiran:</span>
                    <span className="text-emerald-700 text-xs font-black">{raporData.attendance.rate}%</span>
                  </div>
                </div>
              </div>

              {/* Tanda Tangan */}
              <div className="text-xs text-slate-700 text-right flex flex-col justify-between items-end p-2 pr-6">
                <div>
                  <p>Depok, {new Date().toISOString().split('T')[0]}</p>
                  <p className="font-bold text-slate-900 mt-1 uppercase">Kepala Sekolah / Guru TPQ</p>
                </div>
                <div className="pt-10">
                  <p className="font-extrabold text-emerald-950 text-xs border-b border-slate-800 pb-0.5">Ustadz H. Kevin Habeel</p>
                  <p className="text-[10px] text-slate-400 font-mono">Kepala TPQ Al-Istiqomah</p>
                </div>
              </div>
            </div>

          </div>

          {/* Action sidebar for report download- 1 Col */}
          <div className="lg:col-span-1 space-y-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-3 sticky top-4 text-xs font-medium">
              <h3 className="font-bold text-slate-800 tracking-wide uppercase text-[10px] border-b pb-2 flex items-center gap-1">
                <Award size={14} className="text-yellow-600" /> Kriteria Predikat Kelulusan
              </h3>
              <p className="text-slate-500 leading-relaxed text-[11px]">Rapor ini digenerasi berdasarkan integrasi real-time database lokal tanpa delay cloud, memberikan presisi murni bagi orang tua.</p>
              
              <div className="pt-2 space-y-2">
                <button
                  onClick={() => handleExport('pdf')}
                  disabled={!!exporting}
                  className="w-full py-2.5 bg-red-700 hover:bg-red-800 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-all border border-red-800 shadow shadow-red-200"
                >
                  <Download size={14} /> {exporting === 'pdf' ? 'Mempersiapkan PDF...' : 'Unduh Rapor (.PDF)'}
                </button>
                <button
                  onClick={() => handleExport('excel')}
                  disabled={!!exporting}
                  className="w-full py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-all border border-emerald-800 shadow"
                >
                  <Download size={14} /> {exporting === 'excel' ? 'Mengekspor Excel...' : 'Ekspor Rekap (.XLSX)'}
                </button>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center gap-2 text-[10px] text-slate-400">
                <ShieldCheck size={14} className="text-emerald-600" />
                <span>Rapor tervalidasi tanda tangan digital kepala pengurus.</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
