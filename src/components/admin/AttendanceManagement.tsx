/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { User, Absensi, TPQDatabase } from '../../types';
import { Calendar, Clock, Check, Users, AlertCircle, RefreshCw } from 'lucide-react';

interface AttendanceManagementProps {
  database: TPQDatabase;
  onUpdateDatabase: (newDb: TPQDatabase) => void;
  adminId: string;
}

export default function AttendanceManagement({ database, onUpdateDatabase, adminId }: AttendanceManagementProps) {
  // Sesi options from system configuration
  const sesiOptions = database.system_config.sesi_list;

  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [selectedSesi, setSelectedSesi] = useState<string>(sesiOptions[1] || sesiOptions[0] || 'Sore');
  
  // State to hold temporal records for editing
  const [attendanceRecords, setAttendanceRecords] = useState<Record<string, { status: 'hadir' | 'izin' | 'sakit' | 'alpha', catatan: string }>>({});
  const [isLoaded, setIsLoaded] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  // Saring murid aktif saja
  const activeStudents = database.users.filter(u => u.is_active);

  // Load existing attendance if exists for selectedDate + selectedSesi
  const handleLoadOrCreateAttendance = () => {
    const existing = database.absensis.filter(a => a.tanggal === selectedDate && a.sesi === selectedSesi);
    
    const initialRecords: Record<string, { status: 'hadir' | 'izin' | 'sakit' | 'alpha', catatan: string }> = {};
    
    activeStudents.forEach(student => {
      const recorded = existing.find(a => a.user_id === student.id);
      if (recorded) {
        initialRecords[student.id] = {
          status: recorded.status,
          catatan: recorded.catatan || ''
        };
      } else {
        // Default value: alpha
        initialRecords[student.id] = {
          status: 'alpha',
          catatan: ''
        };
      }
    });

    setAttendanceRecords(initialRecords);
    setIsLoaded(true);
    setSuccessMsg('');
  };

  // React to date / session changing
  React.useEffect(() => {
    setIsLoaded(false);
  }, [selectedDate, selectedSesi]);

  // Handle individual checkbox/radio status click
  const handleStatusChange = (studentId: string, newStatus: 'hadir' | 'izin' | 'sakit' | 'alpha') => {
    setAttendanceRecords(prev => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        status: newStatus
      }
    }));
  };

  // Handle individual note input
  const handleNoteChange = (studentId: string, note: string) => {
    setAttendanceRecords(prev => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        catatan: note
      }
    }));
  };

  // Quick mark all as "hadir"
  const handleMarkAllAsPresent = () => {
    const updated = { ...attendanceRecords };
    activeStudents.forEach(s => {
      updated[s.id] = {
        ...updated[s.id],
        status: 'hadir'
      };
    });
    setAttendanceRecords(updated);
  };

  // Save attendance
  const handleSaveAttendance = () => {
    // 1. Delete existing for this date & session
    const filteredOld = database.absensis.filter(a => !(a.tanggal === selectedDate && a.sesi === selectedSesi));

    // 2. Add new entries
    const newAbsensis: Absensi[] = [...filteredOld];
    
    (Object.entries(attendanceRecords) as [string, { status: 'hadir' | 'izin' | 'sakit' | 'alpha', catatan: string }][]).forEach(([studentId, data]) => {
      newAbsensis.push({
        id: `abs_${studentId}_${selectedDate}_${selectedSesi}_${Date.now()}`,
        user_id: studentId,
        admin_id: adminId,
        tanggal: selectedDate,
        sesi: selectedSesi,
        status: data.status,
        catatan: data.catatan,
        created_at: new Date().toISOString()
      });
    });

    onUpdateDatabase({
      ...database,
      absensis: newAbsensis
    });

    setSuccessMsg(`Berhasil menyimpan absensi ${activeStudents.length} murid untuk Sesi ${selectedSesi} Tanggal ${selectedDate}!`);
    setTimeout(() => setSuccessMsg(''), 5000);
  };

  // Calculate statistics of loaded records
  const stats = React.useMemo(() => {
    if (!isLoaded) return { hadir: 0, izin: 0, sakit: 0, alpha: 0, total: 0 };
    const values = Object.values(attendanceRecords) as { status: 'hadir' | 'izin' | 'sakit' | 'alpha', catatan: string }[];
    return {
      hadir: values.filter(v => v.status === 'hadir').length,
      izin: values.filter(v => v.status === 'izin').length,
      sakit: values.filter(v => v.status === 'sakit').length,
      alpha: values.filter(v => v.status === 'alpha').length,
      total: values.length
    };
  }, [attendanceRecords, isLoaded]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold font-sans tracking-tight text-slate-800">Presensi & Absensi Harian</h1>
        <p className="text-xs text-slate-500 mt-1">Lakukan pencatatan tingkat kehadiran murid santri per sesi harian. Dukungan database lokal membuat riwayat aman dari kehilangan.</p>
      </div>

      {/* Date & Session Picker Card */}
      <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-4">
        <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
          <Calendar size={13} /> 📅 Pengaturan Parameter Absensi
        </h2>
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <div className="w-full md:w-auto flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Pilih Tanggal Sesi</label>
              <input
                type="date"
                className="w-full px-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-emerald-500 text-slate-800 font-bold"
                value={selectedDate}
                onChange={e => setSelectedDate(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Pilih Sesi Operasional</label>
              <select
                className="w-full px-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-550 text-slate-800 font-bold"
                value={selectedSesi}
                onChange={e => setSelectedSesi(e.target.value)}
              >
                {sesiOptions.map(sesi => (
                  <option key={sesi} value={sesi}>Sesi {sesi}</option>
                ))}
              </select>
            </div>
          </div>

          <button
            onClick={handleLoadOrCreateAttendance}
            className="w-full md:w-auto px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all shrink-0 self-end shadow-sm"
          >
            <RefreshCw size={14} className={!isLoaded ? 'animate-spin' : ''} />
            Mulai Input / Muat Data Absen
          </button>
        </div>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-50 border-l-4 border-emerald-500 rounded-xl text-emerald-800 text-xs font-semibold flex items-center gap-2">
          <Check size={16} /> {successMsg}
        </div>
      )}

      {/* Main Checklist panel */}
      {isLoaded ? (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* List Table of Students - 3 Cols */}
          <div className="lg:col-span-3 space-y-4">
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="flex justify-between items-center bg-slate-50/70 p-4 border-b border-slate-100">
                <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                  <Users size={14} /> Daftar Murid Aktif TPQ ({activeStudents.length} Jiwa)
                </span>
                <button
                  onClick={handleMarkAllAsPresent}
                  className="px-3 py-1 bg-white hover:bg-emerald-50 text-emerald-700 border border-emerald-250 rounded-lg text-[10px] font-black cursor-pointer transition-all"
                >
                  ✓ Hadirkan Semua Murid
                </button>
              </div>

              <div className="max-h-[500px] overflow-y-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-100 text-[9px] font-extrabold text-slate-400 uppercase tracking-widest sticky top-0 bg-white shadow-xs">
                      <th className="p-4">Identitas Murid</th>
                      <th className="p-4 text-center">Kehadiran (Pilih Salah Satu)</th>
                      <th className="p-4">Catatan Khusus (Alasan)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs">
                    {activeStudents.map(student => {
                      const record = attendanceRecords[student.id] || { status: 'alpha', catatan: '' };
                      return (
                        <tr key={student.id} className="hover:bg-slate-50/20 transition-all">
                          <td className="p-4">
                            <div className="flex items-center gap-2.5">
                              <span className="text-base">👦</span>
                              <div>
                                <p className="font-extrabold text-slate-800">{student.nama_lengkap}</p>
                                <p className="text-[9px] text-slate-400 mt-0.5">Jilid: {database.levels.find(l => l.id === student.current_level_id)?.nama} | Panggilan: {student.nama_panggilan}</p>
                              </div>
                            </div>
                          </td>
                          <td className="p-4" onClick={e => e.stopPropagation()}>
                            <div className="flex items-center justify-center gap-1.5">
                              {(['hadir', 'izin', 'sakit', 'alpha'] as const).map(status => (
                                <button
                                  key={status}
                                  type="button"
                                  onClick={() => handleStatusChange(student.id, status)}
                                  className={`px-2.5 py-1 text-[10px] font-black border transition-all rounded-lg select-none cursor-pointer uppercase ${
                                    record.status === status
                                      ? status === 'hadir' ? 'bg-emerald-600 text-white border-emerald-700 font-bold'
                                      : status === 'izin' ? 'bg-amber-500 text-white border-amber-600 font-bold'
                                      : status === 'sakit' ? 'bg-blue-500 text-white border-blue-600 font-bold'
                                      : 'bg-red-650 text-white border-red-750 font-bold'
                                      : 'bg-slate-50 hover:bg-slate-100 text-slate-500 border-slate-200'
                                  }`}
                                >
                                  {status}
                                </button>
                              ))}
                            </div>
                          </td>
                          <td className="p-4">
                            <input
                              type="text"
                              placeholder="Ketik sakit panas, izin mudik, dll..."
                              className="w-full px-2.5 py-1 text-[10px] bg-slate-50 border border-slate-150 rounded"
                              value={record.catatan}
                              onChange={e => handleNoteChange(student.id, e.target.value)}
                            />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex justify-end pt-2">
              <button
                onClick={handleSaveAttendance}
                className="w-full md:w-auto px-8 py-3 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-black rounded-xl cursor-pointer transition-all shadow-md shadow-emerald-50 flex items-center justify-center gap-1.5"
              >
                <Check size={15} /> Simpan Data Absensi Sesi Sekarang
              </button>
            </div>
          </div>

          {/* Sesi Stats Summary - 1 Col */}
          <div className="lg:col-span-1 space-y-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-4 sticky top-4">
              <h3 className="font-bold text-xs text-slate-800 uppercase tracking-wider border-b border-slate-100 pb-2">📊 Resume Absensi Sesi</h3>
              
              <div className="space-y-3.5">
                {/* Total */}
                <div className="p-3 bg-slate-50 rounded-xl flex justify-between items-center">
                  <span className="text-xs text-slate-500 font-semibold">Total Santri Diolah:</span>
                  <span className="font-black text-slate-800 text-sm">{stats.total} Santri</span>
                </div>

                {/* Hadir Bar */}
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between font-bold text-emerald-800 bg-emerald-50/50 p-2 rounded-lg border border-emerald-100">
                    <span>Hadir</span> <span className="font-extrabold">{stats.hadir} Murid</span>
                  </div>
                </div>

                {/* Izin */}
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between font-bold text-amber-800 bg-amber-50/50 p-2 rounded-lg border border-amber-100">
                    <span>Izin</span> <span className="font-extrabold">{stats.izin} Murid</span>
                  </div>
                </div>

                {/* Sakit */}
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between font-bold text-blue-800 bg-blue-50/50 p-2 rounded-lg border border-blue-100">
                    <span>Sakit</span> <span className="font-extrabold">{stats.sakit} Murid</span>
                  </div>
                </div>

                {/* Alpha */}
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between font-bold text-red-800 bg-red-50/50 p-2 rounded-lg border border-red-100">
                    <span>Alpha</span> <span className="font-extrabold">{stats.alpha} Murid</span>
                  </div>
                </div>

                {/* Kehadiran Procentase progress bar */}
                <div className="pt-3 border-t border-slate-100">
                  <div className="flex justify-between text-[10px] font-bold text-slate-500">
                    <span>PROSENTASE AKTIAL:</span>
                    <span className="text-emerald-700">{stats.total > 0 ? Math.round(((stats.hadir + stats.izin + stats.sakit) / stats.total) * 100) : 0}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full mt-1.5 overflow-hidden">
                    <div 
                      className="h-full bg-emerald-600 rounded-full transition-all duration-500" 
                      style={{ width: `${stats.total > 0 ? ((stats.hadir + stats.izin + stats.sakit) / stats.total) * 100 : 0}%` }}
                    />
                  </div>
                  <span className="text-[9px] text-slate-400 mt-1 block italic text-center">Tingkat partisipasi harian Al-Istiqomah</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-dashed border-slate-300 shadow-sm p-10 text-center text-slate-400 flex flex-col items-center justify-center p-12">
          <span className="text-5xl">📋</span>
          <h4 className="font-black text-xs text-slate-650 uppercase tracking-widest mt-4">Pilih Tanggal & Klik Tombol Muat Di Atas</h4>
          <p className="text-[11px] text-slate-400 mt-1.5 max-w-sm leading-relaxed">Pintu absensi akan tertutup otomatis, dan me-load data historikal jika sudah di-input sebelumnya untuk menghindari tumpang tindih records.</p>
        </div>
      )}
    </div>
  );
}
