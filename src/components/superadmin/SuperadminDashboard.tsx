/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Admin, TPQDatabase } from '../../types';
import { Shield, Plus, Key, ToggleLeft, ToggleRight, Settings, Info, Save, Layers, Clock, LogOut } from 'lucide-react';

interface SuperadminDashboardProps {
  database: TPQDatabase;
  onUpdateDatabase: (newDb: TPQDatabase) => void;
  onLogout: () => void;
  adminUser: Admin;
}

export default function SuperadminDashboard({ database, onUpdateDatabase, onLogout, adminUser }: SuperadminDashboardProps) {
  // Navigation tabs: 'dashboard' | 'admins' | 'settings'
  const [activeTab, setActiveTab] = useState<'dashboard' | 'admins' | 'settings'>('dashboard');

  // Modal / Form States for Admin Management
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [modalMode, setModalMode] = useState<'add' | 'edit'>('add');
  const [selectedAdminId, setSelectedAdminId] = useState<string | null>(null);

  // Form Fields for Admin
  const [adminName, setAdminName] = useState('');
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPhone, setAdminPhone] = useState('');
  const [adminRole, setAdminRole] = useState<'superadmin' | 'admin'>('admin');
  const [adminPassword, setAdminPassword] = useState('');
  const [adminActive, setAdminActive] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  // Form Fields for Settings
  const [sysName, setSysName] = useState(database.system_config.nama_tpq);
  const [sysLogo, setSysLogo] = useState(database.system_config.logo_url);
  const [sysDesc, setSysDesc] = useState(database.system_config.deskripsi);
  const [sysYear, setSysYear] = useState(database.system_config.tahun_ajaran);
  const [sysSessions, setSysSessions] = useState(database.system_config.sesi_list.join(', '));
  const [settingsSuccess, setSettingsSuccess] = useState(false);

  // Mock Logs of System Actions
  const [logs, setLogs] = useState([
    { id: 1, action: "Mengubah logo sistem", target: "TPQ Al-Istiqomah", actor: adminUser.nama, time: "Hari ini, 10:15" },
    { id: 2, action: "Menambahkan admin baru", target: "Ustadz Ahmad Fauzi", actor: adminUser.nama, time: "Kemarin, 14:30" },
    { id: 3, action: "Membuat pengumuman baru", target: "Pemberitahuan Ujian Kenaikan Jilid", actor: "Ustadz H. Kevin Habeel", time: "2 hari yang lalu" },
    { id: 4, action: "Koreksi absensi kehadiran", target: "Muhammad Al-Fatih", actor: "Ustadzah Siti Aminah", time: "4 hari yang lalu" }
  ]);

  // Open Admin Form Modal
  const handleOpenAdminModal = (mode: 'add' | 'edit', admin?: Admin) => {
    setErrorMsg('');
    setModalMode(mode);
    if (mode === 'add') {
      setSelectedAdminId(null);
      setAdminName('');
      setAdminEmail('');
      setAdminPhone('');
      setAdminRole('admin');
      setAdminPassword('password');
      setAdminActive(true);
    } else if (admin) {
      setSelectedAdminId(admin.id);
      setAdminName(admin.nama);
      setAdminEmail(admin.email);
      setAdminPhone(admin.no_hp);
      setAdminRole(admin.role);
      setAdminPassword('');
      setAdminActive(admin.is_active);
    }
    setShowAdminModal(true);
  };

  // Handle Save Admin Account
  const handleSaveAdmin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!adminName || !adminEmail) {
      setErrorMsg('Nama dan Email wajib diisi.');
      return;
    }

    const emailExist = database.admins.some(a => a.email.toLowerCase() === adminEmail.toLowerCase() && a.id !== selectedAdminId);
    if (emailExist) {
      setErrorMsg('Email sudah terdaftar untuk admin lain.');
      return;
    }

    let updatedAdmins = [...database.admins];

    if (modalMode === 'add') {
      const newAdmin: Admin = {
        id: `admin_${Date.now()}`,
        nama: adminName,
        email: adminEmail,
        no_hp: adminPhone,
        role: adminRole,
        is_active: adminActive,
        created_at: new Date().toISOString()
      };
      updatedAdmins.push(newAdmin);

      // Add to logs
      setLogs([
        { id: Date.now(), action: "Menambahkan admin baru", target: adminName, actor: adminUser.nama, time: "Baru Saja" },
        ...logs
      ]);
    } else {
      updatedAdmins = updatedAdmins.map(a => {
        if (a.id === selectedAdminId) {
          return {
            ...a,
            nama: adminName,
            email: adminEmail,
            no_hp: adminPhone,
            role: adminRole,
            is_active: adminActive
          };
        }
        return a;
      });

      // Add to logs
      setLogs([
        { id: Date.now(), action: "Memperbarui akun admin", target: adminName, actor: adminUser.nama, time: "Baru Saja" },
        ...logs
      ]);
    }

    onUpdateDatabase({
      ...database,
      admins: updatedAdmins
    });

    setShowAdminModal(false);
  };

  // Toggle Admin Status
  const handleToggleAdminStatus = (admin: Admin) => {
    if (admin.id === adminUser.id) {
      alert("Anda tidak dapat menonaktifkan akun Anda sendiri!");
      return;
    }

    const updatedAdmins = database.admins.map(a => {
      if (a.id === admin.id) {
        return { ...a, is_active: !a.is_active };
      }
      return a;
    });

    onUpdateDatabase({
      ...database,
      admins: updatedAdmins
    });

    setLogs([
      { id: Date.now(), action: `Mengubah status akun menjadi ${!admin.is_active ? 'AKTIF' : 'NONAKTIF'}`, target: admin.nama, actor: adminUser.nama, time: "Baru Saja" },
      ...logs
    ]);
  };

  // Handle Save System Config
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setSettingsSuccess(false);

    if (!sysName) {
      alert("Nama TPQ wajib diisi!");
      return;
    }

    const sessionsArray = sysSessions.split(',').map(s => s.trim()).filter(s => s !== '');
    if (sessionsArray.length === 0) {
      alert("Sesi TPQ minimal harus ada satu!");
      return;
    }

    const updatedDb: TPQDatabase = {
      ...database,
      system_config: {
        nama_tpq: sysName,
        logo_url: sysLogo || "🕌",
        deskripsi: sysDesc,
        tahun_ajaran: sysYear || "2026/2027",
        sesi_list: sessionsArray
      }
    };

    onUpdateDatabase(updatedDb);
    setSettingsSuccess(true);
    setTimeout(() => setSettingsSuccess(false), 3000);

    setLogs([
      { id: Date.now(), action: "Mengubah Konfigurasi Sistem", target: sysName, actor: adminUser.nama, time: "Baru Saja" },
      ...logs
    ]);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Superadmin Sidebar navigation */}
      <aside className="w-full md:w-64 bg-[#3A4D39] text-[#ECE3CE] flex flex-col p-4 shrink-0 shadow-lg border-r border-[#4F6F52]">
        <div className="flex items-center gap-3 pb-6 pt-3 px-2 border-b border-[#4F6F52]">
          <span className="text-3s p-1.5 bg-[#4F6F52] shadow rounded-xl">{database.system_config.logo_url || "🕌"}</span>
          <div>
            <h2 className="font-bold text-sm leading-tight text-[#FDFBF7] mb-0.5">{database.system_config.nama_tpq}</h2>
            <span className="text-[10px] uppercase font-mono tracking-wider text-[#A9B388] font-bold bg-[#4F6F52]/40 px-1.5 py-0.5 rounded border border-[#739072]/50">SUPERADMIN ACCESS</span>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 space-y-1.5 mt-6">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold flex items-center gap-2.5 transition-all cursor-pointer ${activeTab === 'dashboard' ? 'bg-[#4F6F52] text-[#FDFBF7] shadow-md' : 'text-[#ECE3CE]/85 hover:bg-[#4F6F52]/60 hover:text-white'}`}
          >
            <Shield size={16} /> Hub Dashboard
          </button>
          <button
            onClick={() => setActiveTab('admins')}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold flex items-center gap-2.5 transition-all cursor-pointer ${activeTab === 'admins' ? 'bg-[#4F6F52] text-[#FDFBF7] shadow-md' : 'text-[#ECE3CE]/85 hover:bg-[#4F6F52]/60 hover:text-white'}`}
          >
            <Plus size={16} /> Kelola Pengurus/Admin
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold flex items-center gap-2.5 transition-all cursor-pointer ${activeTab === 'settings' ? 'bg-[#4F6F52] text-[#FDFBF7] shadow-md' : 'text-[#ECE3CE]/85 hover:bg-[#4F6F52]/60 hover:text-white'}`}
          >
            <Settings size={16} /> Pengaturan Sistem
          </button>
        </nav>

        {/* Footer profile info & logoff */}
        <div className="pt-4 border-t border-[#4F6F52] mt-auto flex flex-col gap-2">
          <div className="px-2">
            <p className="text-[9px] text-[#ECE3CE]/60 font-mono">AKTIF SEBAGAI:</p>
            <p className="text-xs font-bold text-[#FDFBF7] truncate">{adminUser.nama}</p>
          </div>
          <button 
            onClick={onLogout}
            className="w-full mt-2 px-3 py-2 bg-[#739072] hover:bg-[#9A3B3B] hover:text-white text-[#FDFBF7] text-xs font-semibold rounded-lg flex items-center gap-2 transition-all cursor-pointer"
          >
            <LogOut size={14} /> Keluar Sistem (Logout)
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-8 overflow-y-auto">
        {/* TAB 1: Hub Dashboard */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-extrabold text-slate-800 font-sans tracking-tight">Superadmin Control Center</h1>
              <p className="text-slate-500 text-xs mt-1">Gunakan panel ini untuk mengelola kredensial pengurus TPQ, mengubah logo, dan penataan sesi TPQ.</p>
            </div>

            {/* Widgets Section */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-slate-150 shadow-sm flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">Total Pengurus/Admin</p>
                  <p className="text-2xl font-black text-slate-800 mt-1">{database.admins.length} <span className="text-xs text-slate-500 font-normal">Ust/Usth</span></p>
                </div>
                <div className="h-10 w-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
                  🛡️
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-150 shadow-sm flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">Total Santri Aktif</p>
                  <p className="text-2xl font-black text-slate-800 mt-1">{database.users.filter(u => u.is_active).length} <span className="text-xs text-slate-500 font-normal">Murid</span></p>
                </div>
                <div className="h-10 w-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                  👦
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-150 shadow-sm flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">Konten Cerita & Panduan</p>
                  <p className="text-2xl font-black text-slate-800 mt-1">{(database.cerita_kisahs.length + database.panduan_praktiks.length)} <span className="text-xs text-slate-500 font-normal">Publish</span></p>
                </div>
                <div className="h-10 w-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                  📚
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-150 shadow-sm flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">Tahun Ajaran Aktif</p>
                  <p className="text-lg font-black text-slate-800 mt-1">{database.system_config.tahun_ajaran}</p>
                </div>
                <div className="h-10 w-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center font-bold">
                  📅
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Quick Config Profile Card */}
              <div className="bg-white p-5 rounded-2xl border border-slate-150 shadow-sm lg:col-span-1 space-y-4">
                <h3 className="font-bold text-xs text-slate-800 uppercase tracking-wider border-b border-slate-100 pb-2">🕌 Profil Singkat TPQ</h3>
                <div className="text-center py-4 bg-emerald-50/50 rounded-xl">
                  <span className="text-5xl">{database.system_config.logo_url}</span>
                  <p className="font-extrabold text-emerald-950 mt-2 text-sm">{database.system_config.nama_tpq}</p>
                  <p className="text-xs text-emerald-800 px-3 font-medium mt-1 leading-relaxed">{database.system_config.deskripsi || "Tidak ada deskripsi."}</p>
                </div>
                <div className="space-y-2 text-xs">
                  <p className="flex justify-between text-slate-500"><span>Tahun Ajaran:</span> <span className="font-bold text-slate-700">{database.system_config.tahun_ajaran}</span></p>
                  <p className="flex justify-between text-slate-500"><span>Sesi Operasional:</span> <span className="font-bold text-slate-700">{database.system_config.sesi_list.join(', ')}</span></p>
                </div>
                <button
                  onClick={() => setActiveTab('settings')}
                  className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg text-[11px] uppercase tracking-wider cursor-pointer transition-all"
                >
                  Edit Data Config
                </button>
              </div>

              {/* Logs Timeline */}
              <div className="bg-white p-5 rounded-2xl border border-slate-150 shadow-sm lg:col-span-2 space-y-4">
                <h3 className="font-bold text-xs text-slate-800 uppercase tracking-wider border-b border-slate-100 pb-2">📋 Log Log Aktivitas Sistem</h3>
                <div className="space-y-4">
                  {logs.map(log => (
                    <div key={log.id} className="flex gap-3 text-xs border-b border-slate-50 pb-2.5 last:border-0 last:pb-0">
                      <div className="h-6 w-6 rounded bg-slate-100 flex items-center justify-center font-bold">⚙️</div>
                      <div className="flex-1">
                        <p className="text-slate-800 font-medium">
                          <span className="font-bold text-slate-900">{log.actor}</span>: {log.action} pada <span className="font-bold text-emerald-800">{log.target}</span>
                        </p>
                        <p className="text-[10px] text-slate-400 mt-0.5">{log.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Kelola Pengurus */}
        {activeTab === 'admins' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h1 className="text-2xl font-extrabold text-slate-800 font-sans tracking-tight">Manajemen Orang Pengurus / Guru</h1>
                <p className="text-slate-500 text-xs mt-1">Daftar ustadz dan ustadzah yang berhak menginput absensi dan penilaian harian anak TPQ.</p>
              </div>
              <button
                onClick={() => handleOpenAdminModal('add')}
                className="px-4 py-2 bg-purple-700 hover:bg-purple-800 text-white rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer transition-all shadow-md shadow-purple-200"
              >
                <Plus size={16} /> Tambah Admin Baru
              </button>
            </div>

            {/* Admins Table */}
            <div className="bg-white rounded-2xl border border-slate-150 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-100 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                      <th className="p-4">Nama Pengurus</th>
                      <th className="p-4">Email Login</th>
                      <th className="p-4">No. HP</th>
                      <th className="p-4">Role Akun</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-center">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs">
                    {database.admins.map(adm => (
                      <tr key={adm.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="p-4">
                          <div className="flex items-center gap-2.5">
                            <span className="text-lg">📿</span>
                            <div>
                              <p className="font-bold text-slate-800">{adm.nama}</p>
                              <p className="text-[10px] text-slate-400 mt-0.5">Dibuat: {new Date(adm.created_at).toLocaleDateString()}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4 font-mono text-slate-600">{adm.email}</td>
                        <td className="p-4 text-slate-600">{adm.no_hp || "-"}</td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${adm.role === 'superadmin' ? 'bg-purple-100 text-purple-800 border border-purple-200' : 'bg-blue-100 text-blue-800 border border-blue-200'}`}>
                            {adm.role}
                          </span>
                        </td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${adm.is_active ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'}`}>
                            {adm.is_active ? "Aktif" : "Non-Aktif"}
                          </span>
                        </td>
                        <td className="p-4 text-center">
                          <div className="flex justify-center gap-1.5">
                            <button
                              onClick={() => handleOpenAdminModal('edit', adm)}
                              className="px-2 py-1 bg-slate-100 hover:bg-slate-200 rounded text-slate-600 text-[10px] font-bold cursor-pointer"
                            >
                              Edit Profile
                            </button>
                            <button
                              onClick={() => handleToggleAdminStatus(adm)}
                              className={`px-2 py-1 rounded text-[10px] font-bold cursor-pointer transition-all ${adm.is_active ? 'bg-amber-50 hover:bg-amber-100 text-amber-700' : 'bg-green-50 hover:bg-green-100 text-green-700'}`}
                            >
                              {adm.is_active ? "Nonaktifkan" : "Aktifkan"}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: Pengaturan Sistem */}
        {activeTab === 'settings' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-extrabold text-slate-800 font-sans tracking-tight">Pengaturan Fundamental Sistem</h1>
              <p className="text-slate-500 text-xs mt-1">Konfigurasi nama TPQ, simbol emoji, deskripsi, tahun ajaran baru, dan sesi-sesi belajar.</p>
            </div>

            {settingsSuccess && (
              <div className="p-4 bg-emerald-50 border-l-4 border-emerald-500 rounded-xl text-emerald-800 text-xs font-semibold">
                🎉 Pengaturan sistem berhasil disimpan dan diperbarui secara global!
              </div>
            )}

            <div className="bg-white rounded-2xl border border-slate-150 shadow-sm p-6 max-w-2xl">
              <form onSubmit={handleSaveSettings} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Nama Resmi TPQ</label>
                    <input
                      type="text"
                      className="w-full px-4.5 py-2.5 text-slate-800 bg-slate-5 font-bold border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-550 text-sm focus:bg-white"
                      value={sysName}
                      onChange={e => setSysName(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Simbol Logo / Emoji</label>
                    <input
                      type="text"
                      maxLength={5}
                      className="w-full px-4.5 py-2.5 text-center text-slate-800 bg-slate-5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-550 text-base focus:bg-white"
                      value={sysLogo}
                      onChange={e => setSysLogo(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Deskripsi Visi Misi TPQ</label>
                  <textarea
                    rows={3}
                    className="w-full px-4.5 py-2.5 text-slate-800 bg-slate-5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-550 text-xs focus:bg-white"
                    value={sysDesc}
                    onChange={e => setSysDesc(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Tahun Ajaran Aktif</label>
                    <input
                      type="text"
                      placeholder="Contoh: 2026/2027"
                      className="w-full px-4.5 py-2.5 text-slate-800 bg-slate-5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-550 text-sm focus:bg-white"
                      value={sysYear}
                      onChange={e => setSysYear(e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Daftar Sesi Harian (Pisahkan Koma)</label>
                    <input
                      type="text"
                      placeholder="Contoh: Pagi, Sore, Malam"
                      className="w-full px-4.5 py-2.5 text-slate-800 bg-slate-5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-550 text-sm focus:bg-white font-mono"
                      value={sysSessions}
                      onChange={e => setSysSessions(e.target.value)}
                    />
                    <span className="text-[10px] text-slate-400 mt-1 block">Sesi ini akan otomatis menjadi opsi dropdown pada daftar absensi santri.</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex justify-end">
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-xl text-xs flex items-center gap-2 cursor-pointer shadow-md shadow-emerald-50 w-full md:w-auto justify-center"
                  >
                    <Save size={16} /> Simpan Seluruh Config
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>

      {/* Admin Operations Modal Form */}
      {showAdminModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full border border-slate-100 p-6 shadow-2xl relative">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4 border-b border-slate-50 pb-2">
              {modalMode === 'add' ? "➕ Tambah Pengurus Baru" : "✏️ Edit Profil Pengurus"}
            </h3>

            {errorMsg && (
              <div className="p-3 bg-red-50 text-red-700 border-l-4 border-red-500 text-xs font-medium rounded mb-3">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSaveAdmin} className="space-y-4 text-xs font-semibold">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Nama Lengkap (Ust / Usth)</label>
                <input
                  type="text"
                  placeholder="Ustadz / Ustadzah ..."
                  className="w-full px-4 py-2 bg-slate-50 text-slate-800 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
                  value={adminName}
                  onChange={e => setAdminName(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Email Kredensial Login</label>
                <input
                  type="email"
                  placeholder="name@tpq.com"
                  className="w-full px-4 py-2 bg-slate-50 text-slate-800 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white font-mono"
                  value={adminEmail}
                  onChange={e => setAdminEmail(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Nomor Handphone</label>
                <input
                  type="text"
                  placeholder="081..."
                  className="w-full px-4 py-2 bg-slate-50 text-slate-800 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
                  value={adminPhone}
                  onChange={e => setAdminPhone(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Role Utama</label>
                  <select
                    className="w-full px-4 py-2 bg-slate-50 text-slate-800 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
                    value={adminRole}
                    onChange={e => setAdminRole(e.target.value as 'superadmin' | 'admin')}
                  >
                    <option value="admin">Admin (Guru)</option>
                    <option value="superadmin">Superadmin</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Status Keaktifan</label>
                  <select
                    className="w-full px-4 py-2 bg-slate-50 text-slate-800 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
                    value={adminActive ? "yes" : "no"}
                    onChange={e => setAdminActive(e.target.value === "yes")}
                  >
                    <option value="yes">Aktif</option>
                    <option value="no">Nonaktif</option>
                  </select>
                </div>
              </div>

              {modalMode === 'add' && (
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Password Sementara</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 bg-slate-50 text-slate-800 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
                    value={adminPassword}
                    disabled
                  />
                  <span className="text-[9px] text-slate-400 mt-0.5 block">Password default: 'password'. Hubungi IT untuk kustomisasi lebih lanjut.</span>
                </div>
              )}

              <div className="pt-4 border-t border-slate-100 flex justify-end gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setShowAdminModal(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg font-bold cursor-pointer transition-all"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-purple-700 hover:bg-purple-800 text-white rounded-lg font-bold cursor-pointer transition-all shadow-md"
                >
                  Simpan Akun
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
