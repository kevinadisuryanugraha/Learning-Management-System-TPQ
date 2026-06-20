/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { TPQDatabase, Admin } from '../../types';
import StudentManagement from './StudentManagement';
import AttendanceManagement from './AttendanceManagement';
import ValueManagement from './ValueManagement';
import ContentManagement from './ContentManagement';
import AnnouncementManagement from './AnnouncementManagement';
import ReportManagement from './ReportManagement';
import { 
  Users, 
  CheckSquare, 
  GraduationCap, 
  BookOpen, 
  Megaphone, 
  FileSpreadsheet, 
  BarChart2, 
  Home, 
  LogOut,
  Settings,
  Bell,
  Star
} from 'lucide-react';

interface AdminDashboardProps {
  database: TPQDatabase;
  onUpdateDatabase: (newDb: TPQDatabase) => void;
  currentUser: Admin;
  onLogout: () => void;
}

export default function AdminDashboard({ database, onUpdateDatabase, currentUser, onLogout }: AdminDashboardProps) {
  // Navigation tabs: 'home' | 'students' | 'attendance' | 'eval' | 'content' | 'announce' | 'report'
  const [activeTab, setActiveTab] = useState<'home' | 'students' | 'attendance' | 'eval' | 'content' | 'announce' | 'report'>('home');

  // Derive high-level KPIs
  const kpis = React.useMemo(() => {
    const totalStudents = database.users.filter(u => u.is_active).length;
    
    // Attendance KPI for today
    const todayStr = new Date().toISOString().split('T')[0];
    const todayAbs = database.absensis.filter(a => a.tanggal === todayStr);
    const presentToday = todayAbs.filter(a => a.status === 'hadir').length;
    const rateToday = todayAbs.length > 0 ? Math.round((presentToday / todayAbs.length) * 100) : 95;

    // Total memorizations
    const totalHafalan = database.penilaian_hafalans.length;

    // Total content
    const totalDoa = database.duas.length;

    return { totalStudents, rateToday, totalHafalan, totalDoa };
  }, [database]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans select-none">
      
      {/* Top Banner & Profile bar */}
      <header className="bg-white border-b border-[#E5E1DA] text-[#4F4A45] px-6 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 shrink-0 shadow-sm">
        <div className="flex items-center gap-3">
          <span className="text-3 shadow-lg rounded-xl flex items-center justify-center p-1 bg-[#FDFBF7] border border-[#E5E1DA]">{database.system_config.logo_url || '🕋'}</span>
          <div>
            <h1 className="font-extrabold text-base tracking-tight text-[#3A4D39]">{database.system_config.nama_tpq || 'LMS TPQ'}</h1>
            <p className="text-[9px] text-[#827C76] tracking-wider uppercase font-bold font-mono">PANEL ADMINISTRASI & GURU / USTADZ</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right text-xs">
            <p className="font-bold text-[#4F4A45]">{currentUser.nama}</p>
            <p className="text-[9px] text-[#4F6F52] font-black uppercase tracking-wider">Guru / Pembina TPQ</p>
          </div>
          
          <button 
            onClick={onLogout}
            className="px-4 py-2 bg-[#ECE3CE] border border-[#E5E1DA] hover:bg-[#A9B388] text-[#3A4D39] font-black rounded-xl text-[10px] flex items-center gap-1.5 cursor-pointer transition-all uppercase tracking-widest shrink-0"
          >
            <LogOut size={12} /> Keluar
          </button>
        </div>
      </header>

      {/* Main Dashboard Layout with Left Sidebar */}
      <div className="flex-grow flex flex-col lg:flex-row overflow-hidden relative">
        
        {/* Left Nav Sidebar */}
        <aside className="w-full lg:w-64 bg-[#3A4D39] text-[#ECE3CE] border-b lg:border-b-0 lg:border-r border-[#4F6F52] p-5 lg:h-[calc(100vh-68px)] overflow-y-auto shrink-0 flex flex-col justify-between space-y-4">
          <div className="space-y-1.5">
            <span className="text-[9px] font-black text-[#ECE3CE]/60 uppercase tracking-widest pl-3 block mb-2">MENU UTAMA GURU</span>
            
            <button
              onClick={() => setActiveTab('home')}
              className={`w-full px-4 py-2.5 text-xs font-black rounded-xl flex items-center gap-2.5 transition-all text-left cursor-pointer ${activeTab === 'home' ? 'bg-[#4F6F52] text-[#FDFBF7] shadow-sm' : 'text-[#ECE3CE]/85 hover:bg-[#4F6F52]/60 hover:text-white'}`}
            >
              <Home size={15} /> Ikhtisar Beranda
            </button>

            <button
              onClick={() => setActiveTab('students')}
              className={`w-full px-4 py-2.5 text-xs font-black rounded-xl flex items-center gap-2.5 transition-all text-left cursor-pointer ${activeTab === 'students' ? 'bg-[#4F6F52] text-[#FDFBF7] shadow-sm' : 'text-[#ECE3CE]/85 hover:bg-[#4F6F52]/60 hover:text-white'}`}
            >
              <Users size={15} /> Registrasi & Murid
            </button>

            <button
              onClick={() => setActiveTab('attendance')}
              className={`w-full px-4 py-2.5 text-xs font-black rounded-xl flex items-center gap-2.5 transition-all text-left cursor-pointer ${activeTab === 'attendance' ? 'bg-[#4F6F52] text-[#FDFBF7] shadow-sm font-bold' : 'text-[#ECE3CE]/85 hover:bg-[#4F6F52]/60 hover:text-white'}`}
            >
              <CheckSquare size={15} /> Absensi Sesi Harian
            </button>

            <button
              onClick={() => setActiveTab('eval')}
              className={`w-full px-4 py-2.5 text-xs font-black rounded-xl flex items-center gap-2.5 transition-all text-left cursor-pointer ${activeTab === 'eval' ? 'bg-[#4F6F52] text-[#FDFBF7] shadow-sm' : 'text-[#ECE3CE]/85 hover:bg-[#4F6F52]/60 hover:text-white'}`}
            >
              <GraduationCap size={15} /> Input Penilaian Santri
            </button>

            <button
              onClick={() => setActiveTab('content')}
              className={`w-full px-4 py-2.5 text-xs font-black rounded-xl flex items-center gap-2.5 transition-all text-left cursor-pointer ${activeTab === 'content' ? 'bg-[#4F6F52] text-[#FDFBF7] shadow-sm' : 'text-[#ECE3CE]/85 hover:bg-[#4F6F52]/60 hover:text-white'}`}
            >
              <BookOpen size={15} /> Pustaka Kurikulum
            </button>

            <button
              onClick={() => setActiveTab('announce')}
              className={`w-full px-4 py-2.5 text-xs font-black rounded-xl flex items-center gap-2.5 transition-all text-left cursor-pointer ${activeTab === 'announce' ? 'bg-[#4F6F52] text-[#FDFBF7] shadow-sm' : 'text-[#ECE3CE]/85 hover:bg-[#4F6F52]/60 hover:text-white'}`}
            >
              <Megaphone size={15} /> Broadcast Pengumuman
            </button>

            <button
              onClick={() => setActiveTab('report')}
              className={`w-full px-4 py-2.5 text-xs font-black rounded-xl flex items-center gap-2.5 transition-all text-left cursor-pointer ${activeTab === 'report' ? 'bg-[#4F6F52] text-[#FDFBF7] shadow-sm' : 'text-[#ECE3CE]/85 hover:bg-[#4F6F52]/60 hover:text-white'}`}
            >
              <FileSpreadsheet size={15} /> Cetak Rapor Santri
            </button>
          </div>

          {/* Bottom brand summary */}
          <div className="bg-[#4F6F52]/30 p-4 rounded-2xl border border-[#739072]/40 hidden lg:block text-[10px] text-[#ECE3CE]/90 font-sans tracking-wide">
            <p className="font-bold text-[#FDFBF7] mb-1.5">Operasional Sesi TPQ:</p>
            <div className="flex flex-wrap gap-1">
              {database.system_config.sesi_list.map(s => (
                <span key={s} className="px-1.5 py-0.5 bg-[#3A4D39] border border-[#739072]/50 rounded-lg text-[9px] font-black text-[#ECE3CE]">Sesi {s}</span>
              ))}
            </div>
            <p className="mt-3 text-[#ECE3CE]/60 italic text-[9px]">LMS TPQ Versi 1.1 Lokal</p>
          </div>
        </aside>

        {/* Right Active Panel Content Area */}
        <main className="flex-grow p-6 lg:h-[calc(100vh-68px)] overflow-y-auto font-sans relative">
          
          {/* HOME COMPONENT TAB */}
          {activeTab === 'home' && (
            <div className="space-y-6">
              
              {/* Welcome text */}
              <div>
                <h1 className="text-xl font-bold font-sans tracking-tight text-slate-800">Marhaban, Ustadz {currentUser.nama}!</h1>
                <p className="text-xs text-slate-500 mt-1">Selamat bertugas mendidik generasi penghafal Al-Qur'an. Berikut adalah ringkasan performansi belajar santri saat ini.</p>
              </div>

              {/* KPI CARDS GRID */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 bg-white border border-slate-100 shadow-xs rounded-2xl flex items-center gap-4">
                  <div className="p-3 bg-emerald-50/50 rounded-xl text-emerald-800 font-bold text-lg">👦</div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-black uppercase">Santri Bimbingan</p>
                    <p className="text-lg font-black text-slate-800">{kpis.totalStudents} Santri</p>
                  </div>
                </div>

                <div className="p-4 bg-white border border-slate-100 shadow-xs rounded-2xl flex items-center gap-4">
                  <div className="p-3 bg-amber-50/50 rounded-xl text-amber-805 text-amber-600 font-bold text-lg">📈</div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-black uppercase">Kehadiran Hari Ini</p>
                    <p className="text-lg font-black text-slate-800">{kpis.rateToday}% Rate</p>
                  </div>
                </div>

                <div className="p-4 bg-white border border-slate-100 shadow-xs rounded-2xl flex items-center gap-4">
                  <div className="p-3 bg-purple-50/50 rounded-xl text-purple-800 font-bold text-lg">⭐</div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-black uppercase">Akumulasi Hafalan</p>
                    <p className="text-lg font-black text-slate-800">{kpis.totalHafalan} Baris</p>
                  </div>
                </div>

                <div className="p-4 bg-white border border-slate-100 shadow-xs rounded-2xl flex items-center gap-4">
                  <div className="p-3 bg-blue-50/50 rounded-xl text-blue-800 font-bold text-lg">🙏</div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-black uppercase">Materi Pustaka</p>
                    <p className="text-lg font-black text-slate-800">{kpis.totalDoa} Doa & Hadits</p>
                  </div>
                </div>
              </div>

              {/* Graphical Overview and Best Performers Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Sesi & Progress Overview - 2 Cols */}
                <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 p-5 space-y-4 shadow-sm">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                    <BarChart2 size={14} /> 📊 Analisa Distribusi Jilid Santri TPQ
                  </h3>
                  
                  <div className="space-y-3.5">
                    {database.levels.map(level => {
                      const count = database.users.filter(u => u.is_active && u.current_level_id === level.id).length;
                      const percentage = kpis.totalStudents > 0 ? Math.round((count / kpis.totalStudents) * 100) : 0;
                      return (
                        <div key={level.id} className="space-y-1 text-xs">
                          <div className="flex justify-between items-center font-bold text-slate-700">
                            <span>🎓 Tingkatan {level.nama}</span>
                            <span className="text-[11px] text-emerald-800">{count} Santri ({percentage}%)</span>
                          </div>
                          <div className="w-full h-2.5 bg-slate-50 border border-slate-100 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-emerald-600 rounded-full transition-all" 
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Best Performers - 1 Col */}
                <div className="lg:col-span-1 bg-white rounded-2xl border border-slate-100 p-5 space-y-4 shadow-sm">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Star size={14} className="text-yellow-600" /> ⭐ Santri Progress Terpuji
                  </h3>

                  <div className="space-y-3">
                    {database.users.filter(u => u.is_active).slice(0, 4).map(student => {
                      const levelName = database.levels.find(l => l.id === student.current_level_id)?.nama || 'Iqra 1';
                      return (
                        <div key={student.id} className="flex justify-between items-center text-xs p-2.5 hover:bg-slate-50 rounded-xl transition-all">
                          <div className="flex items-center gap-2.5">
                            <span className="text-xl">👦</span>
                            <div>
                              <p className="font-extrabold text-slate-800">{student.nama_lengkap}</p>
                              <p className="text-[9px] text-slate-400 mt-0.5">Jilid: {levelName} | Status: Aktif</p>
                            </div>
                          </div>
                          <span className="px-2 py-0.5 bg-emerald-50 text-emerald-800 rounded font-black text-[9px]">LUMINOUS</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>

              {/* Quick Info Alerts mading */}
              <div className="p-4 bg-emerald-50/50 border border-emerald-150 rounded-2xl text-xs flex gap-2.5 relative">
                <span className="text-xl">💡</span>
                <div>
                  <h4 className="font-black text-emerald-950">Petunjuk Administrasi Kelas</h4>
                  <p className="text-slate-650 mt-1 leading-relaxed">Jangan lupa menyimpan absensi terlebih dahulu sebelum mendaftarkan nilai harian di tab "Input Penilaian Santri". Semua riwayat akan dipasangkan ke database lokal browser murid untuk dimonitor secara real-time dari portal privat orang tua.</p>
                </div>
              </div>

            </div>
          )}

          {/* ACTIVE PANEL COMPONENT INJECTION */}
          {activeTab === 'students' && (
            <StudentManagement database={database} onUpdateDatabase={onUpdateDatabase} adminId={currentUser.id} />
          )}

          {activeTab === 'attendance' && (
            <AttendanceManagement database={database} onUpdateDatabase={onUpdateDatabase} adminId={currentUser.id} />
          )}

          {activeTab === 'eval' && (
            <ValueManagement database={database} onUpdateDatabase={onUpdateDatabase} adminId={currentUser.id} />
          )}

          {activeTab === 'content' && (
            <ContentManagement database={database} onUpdateDatabase={onUpdateDatabase} adminId={currentUser.id} />
          )}

          {activeTab === 'announce' && (
            <AnnouncementManagement database={database} onUpdateDatabase={onUpdateDatabase} adminId={currentUser.id} />
          )}

          {activeTab === 'report' && (
            <ReportManagement database={database} />
          )}

        </main>

      </div>

    </div>
  );
}
