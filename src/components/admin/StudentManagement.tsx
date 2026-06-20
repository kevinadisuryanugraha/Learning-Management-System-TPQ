/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { User, Level, TPQDatabase, UserLevelHistory } from '../../types';
import { Search, UserPlus, Filter, Edit2, AlertCircle, ArrowUp, ArrowDown, ClipboardList } from 'lucide-react';

interface StudentManagementProps {
  database: TPQDatabase;
  onUpdateDatabase: (newDb: TPQDatabase) => void;
  adminId: string;
}

export default function StudentManagement({ database, onUpdateDatabase, adminId }: StudentManagementProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterLevel, setFilterLevel] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  // Form States
  const [showFormModal, setShowFormModal] = useState(false);
  const [formMode, setFormMode] = useState<'add' | 'edit'>('add');
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);

  // Form Fields
  const [fullName, setFullName] = useState('');
  const [nickName, setNickName] = useState('');
  const [birthPlace, setBirthPlace] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [gender, setGender] = useState<'L' | 'P'>('L');
  const [parentName, setParentName] = useState('');
  const [parentPhone, setParentPhone] = useState('');
  const [address, setAddress] = useState('');
  const [activeLevelId, setActiveLevelId] = useState('level_1');
  const [studentActive, setStudentActive] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  // Selected Student Detail View
  const [selectedDetailStudent, setSelectedDetailStudent] = useState<User | null>(null);

  // Generate colors based on initial character for avatar
  const getAvatarBg = (username: string) => {
    const colors = [
      'bg-red-100 text-red-800',
      'bg-amber-100 text-amber-800',
      'bg-emerald-100 text-emerald-800',
      'bg-teal-100 text-teal-800',
      'bg-blue-100 text-blue-800',
      'bg-indigo-100 text-indigo-800',
      'bg-purple-100 text-purple-800',
      'bg-pink-100 text-pink-800'
    ];
    let sum = 0;
    for (let i = 0; i < username.length; i++) {
      sum += username.charCodeAt(i);
    }
    return colors[sum % colors.length];
  };

  // Open Form
  const handleOpenForm = (mode: 'add' | 'edit', student?: User) => {
    setErrorMsg('');
    setFormMode(mode);
    if (mode === 'add') {
      setSelectedStudentId(null);
      setFullName('');
      setNickName('');
      setBirthPlace('');
      setBirthDate('');
      setGender('L');
      setParentName('');
      setParentPhone('');
      setAddress('');
      setActiveLevelId('level_1');
      setStudentActive(true);
    } else if (student) {
      setSelectedStudentId(student.id);
      setFullName(student.nama_lengkap);
      setNickName(student.nama_panggilan);
      setBirthPlace(student.tempat_lahir || '');
      setBirthDate(student.tanggal_lahir || '');
      setGender(student.jenis_kelamin);
      setParentName(student.nama_orang_tua || '');
      setParentPhone(student.no_hp_orang_tua || '');
      setAddress(student.alamat || '');
      setActiveLevelId(student.current_level_id);
      setStudentActive(student.is_active);
    }
    setShowFormModal(true);
  };

  // Auto-generate username from nickname
  const handleNickNameChange = (val: string) => {
    setNickName(val);
  };

  const handleSaveStudent = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!fullName || !nickName) {
      setErrorMsg('Nama Lengkap dan Nama Panggilan wajib diisi.');
      return;
    }

    const generatedUsername = nickName.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (!generatedUsername) {
      setErrorMsg('Nama Panggilan tidak valid untuk dijadikan username.');
      return;
    }

    // Check duplicate username
    const usernameExists = database.users.some(u => u.username.toLowerCase() === generatedUsername.toLowerCase() && u.id !== selectedStudentId);
    if (usernameExists) {
      setErrorMsg(`Username '${generatedUsername}' sudah digunakan. Harap ganti nama panggilan sedikit.`);
      return;
    }

    let updatedStudents = [...database.users];
    let updatedHistories = [...database.level_histories];

    if (formMode === 'add') {
      const studentId = `murid_${Date.now()}`;
      const newStudent: User = {
        id: studentId,
        nama_lengkap: fullName,
        nama_panggilan: nickName,
        username: generatedUsername,
        tempat_lahir: birthPlace,
        tanggal_lahir: birthDate,
        jenis_kelamin: gender,
        nama_orang_tua: parentName,
        no_hp_orang_tua: parentPhone,
        alamat: address,
        tanggal_masuk: new Date().toISOString().split('T')[0],
        current_level_id: activeLevelId,
        is_active: studentActive,
        created_at: new Date().toISOString()
      };
      updatedStudents.push(newStudent);

      // Create initial level history
      const initialHistory: UserLevelHistory = {
        id: `hist_${Date.now()}`,
        user_id: studentId,
        level_id: activeLevelId,
        level_sebelumnya_id: null,
        admin_id: adminId,
        tipe: 'awal',
        catatan: "Pendaftaran awal dan penempatan level",
        created_at: new Date().toISOString()
      };
      updatedHistories.push(initialHistory);
    } else {
      updatedStudents = updatedStudents.map(s => {
        if (s.id === selectedStudentId) {
          // If level changed, create a history log
          if (s.current_level_id !== activeLevelId) {
            const levelHistory: UserLevelHistory = {
              id: `hist_${Date.now()}`,
              user_id: s.id,
              level_id: activeLevelId,
              level_sebelumnya_id: s.current_level_id,
              admin_id: adminId,
              tipe: 'awal', // manually customized edit
              catatan: "Perubahan level via edit profil",
              created_at: new Date().toISOString()
            };
            updatedHistories.push(levelHistory);
          }

          return {
            ...s,
            nama_lengkap: fullName,
            nama_panggilan: nickName,
            tempat_lahir: birthPlace,
            tanggal_lahir: birthDate,
            jenis_kelamin: gender,
            nama_orang_tua: parentName,
            no_hp_orang_tua: parentPhone,
            alamat: address,
            current_level_id: activeLevelId,
            is_active: studentActive
          };
        }
        return s;
      });
    }

    onUpdateDatabase({
      ...database,
      users: updatedStudents,
      level_histories: updatedHistories
    });

    // Close and reset
    setShowFormModal(false);
    setSelectedDetailStudent(null);
  };

  // Modify level (Naik / Turun Level)
  const handleChangeLevelTier = (studentId: string, direction: 'up' | 'down') => {
    const student = database.users.find(u => u.id === studentId);
    if (!student) return;

    const currentLevel = database.levels.find(l => l.id === student.current_level_id);
    if (!currentLevel) return;

    let targetOrder = direction === 'up' ? currentLevel.urutan + 1 : currentLevel.urutan - 1;
    const targetLevel = database.levels.find(l => l.urutan === targetOrder);

    if (!targetLevel) {
      alert(direction === 'up' ? 'Murid sudah berada di jilid tertinggi (Al-Qur\'an)!' : 'Murid sudah berada di jilid terendah (Pra-Iqra)!');
      return;
    }

    const confirmMsg = `Naikkan level ${student.nama_lengkap} dari [${currentLevel.nama}] ke [${targetLevel.nama}]?`;
    const confirmMsgDown = `Turunkan level ${student.nama_lengkap} dari [${currentLevel.nama}] ke [${targetLevel.nama}]?`;
    
    if (window.confirm(direction === 'up' ? confirmMsg : confirmMsgDown)) {
      const updatedStudents = database.users.map(u => {
        if (u.id === studentId) {
          return { ...u, current_level_id: targetLevel.id };
        }
        return u;
      });

      const newHistory: UserLevelHistory = {
        id: `hist_${Date.now()}`,
        user_id: studentId,
        level_id: targetLevel.id,
        level_sebelumnya_id: currentLevel.id,
        admin_id: adminId,
        tipe: direction === 'up' ? 'naik' : 'turun',
        catatan: direction === 'up' ? 'Naik jilid secara tartil mendalam' : 'Mengulang jilid kelancaran karena butuh pembinaan lebih lanjut',
        created_at: new Date().toISOString()
      };

      const updatedHistories = [...database.level_histories, newHistory];

      onUpdateDatabase({
        ...database,
        users: updatedStudents,
        level_histories: updatedHistories
      });

      // Update detail visual if open
      const freshStudentObj = updatedStudents.find(u => u.id === studentId);
      if (freshStudentObj) {
        setSelectedDetailStudent(freshStudentObj);
      }
    }
  };

  // Filter students
  const filteredStudents = database.users.filter(s => {
    const matchSearch = s.nama_lengkap.toLowerCase().includes(searchTerm.toLowerCase()) || 
                        s.nama_panggilan.toLowerCase().includes(searchTerm.toLowerCase()) || 
                        s.username.toLowerCase().includes(searchTerm.toLowerCase());
    const matchLevel = filterLevel === 'all' || s.current_level_id === filterLevel;
    const matchStatus = filterStatus === 'all' || 
                        (filterStatus === 'active' && s.is_active) || 
                        (filterStatus === 'inactive' && !s.is_active);

    return matchSearch && matchLevel && matchStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold font-sans tracking-tight text-slate-800">Manajemen Santri / Murid</h1>
          <p className="text-xs text-slate-500 mt-1">Kelola data murid, edit pendaftaran, pantau kontak wali, dan naikkan jilid belajar secara individual.</p>
        </div>
        <button
          onClick={() => handleOpenForm('add')}
          className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 active:bg-emerald-950 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-md shadow-emerald-700/10 transition-all self-start"
        >
          <UserPlus size={15} /> Tambah Murid Baru
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Search, Filter & Table */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex flex-col md:flex-row gap-3">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input
                type="text"
                placeholder="Cari nama murid, panggilan atau username login..."
                className="w-full pl-10 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-550 focus:bg-white text-slate-800 font-semibold"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
            </div>
            
            {/* Filters */}
            <div className="flex gap-2">
              <div className="flex items-center gap-1">
                <Filter size={14} className="text-slate-400 shrink-0" />
                <select
                  className="px-3 py-2 text-xs border border-slate-200 bg-slate-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white font-semibold text-slate-700"
                  value={filterLevel}
                  onChange={e => setFilterLevel(e.target.value)}
                >
                  <option value="all">Semua Jilid</option>
                  {database.levels.map(l => (
                    <option key={l.id} value={l.id}>{l.nama}</option>
                  ))}
                </select>
              </div>

              <select
                className="px-3 py-2 text-xs border border-slate-200 bg-slate-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white font-semibold text-slate-700"
                value={filterStatus}
                onChange={e => setFilterStatus(e.target.value)}
              >
                <option value="all">Status (Semua)</option>
                <option value="active">Aktif</option>
                <option value="inactive">Nonaktif</option>
              </select>
            </div>
          </div>

          {/* Student Table */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                    <th className="p-4">Identitas Murid</th>
                    <th className="p-4">Username Login</th>
                    <th className="p-4 ml-auto">Jilid / Level Saat Ini</th>
                    <th className="p-4">Orang Tua</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-center">Tindakan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {filteredStudents.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-slate-400 font-medium">
                        Tidak ada data murid yang ditemukan dengan kriteria penyaringan tersebut.
                      </td>
                    </tr>
                  ) : (
                    filteredStudents.map(student => {
                      const levelObj = database.levels.find(l => l.id === student.current_level_id);
                      return (
                        <tr 
                          key={student.id} 
                          className={`hover:bg-slate-50/50 transition-colors cursor-pointer ${selectedDetailStudent?.id === student.id ? 'bg-emerald-50/40' : ''}`}
                          onClick={() => setSelectedDetailStudent(student)}
                        >
                          <td className="p-4">
                            <div className="flex items-center gap-3">
                              <div className={`h-9 w-9 rounded-full flex items-center justify-center font-bold text-xs uppercase shrink-0 ${getAvatarBg(student.username)}`}>
                                {student.nama_panggilan.slice(0, 2)}
                              </div>
                              <div>
                                <p className="font-extrabold text-slate-800">{student.nama_lengkap}</p>
                                <p className="text-[10px] text-slate-400 mt-0.5">Panggilan: <span className="font-bold text-slate-600">{student.nama_panggilan}</span> | Kelamin: {student.jenis_kelamin}</p>
                              </div>
                            </div>
                          </td>
                          <td className="p-4">
                            <code className="text-[10px] font-mono px-1.5 py-0.5 bg-slate-100 rounded text-slate-700 font-bold">
                              {student.username}
                            </code>
                          </td>
                          <td className="p-4">
                            <span className="font-bold text-slate-800 px-2 py-0.5 bg-slate-100 rounded-lg text-[10px]">
                              {levelObj?.nama || "-"}
                            </span>
                          </td>
                          <td className="p-4">
                            <p className="font-semibold text-slate-800">{student.nama_orang_tua || "-"}</p>
                            <p className="text-[10px] text-slate-400 mt-0.5">{student.no_hp_orang_tua || ""}</p>
                          </td>
                          <td className="p-4">
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${student.is_active ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-500'}`}>
                              {student.is_active ? "Aktif" : "Keluar"}
                            </span>
                          </td>
                          <td className="p-4 text-center" onClick={e => e.stopPropagation()}>
                            <div className="flex justify-center gap-2">
                              <button
                                onClick={() => handleOpenForm('edit', student)}
                                className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg cursor-pointer"
                                title="Edit Biodata"
                              >
                                <Edit2 size={13} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right 1 Col: Student Detail & Level Operations Card */}
        <div className="lg:col-span-1">
          {selectedDetailStudent ? (
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 space-y-5 sticky top-4">
              <div className="flex justify-between items-start border-b border-slate-100 pb-3">
                <h3 className="font-bold text-xs text-slate-800 uppercase tracking-widest">🔍 Kartu Profil Santri</h3>
                <button 
                  onClick={() => setSelectedDetailStudent(null)} 
                  className="text-xs text-slate-400 hover:text-slate-600"
                >
                  Tutup
                </button>
              </div>

              {/* Top Banner Profil */}
              <div className="text-center bg-slate-50 p-4 rounded-xl">
                <div className={`h-14 w-14 rounded-full mx-auto flex items-center justify-center font-black text-lg uppercase ${getAvatarBg(selectedDetailStudent.username)}`}>
                  {selectedDetailStudent.nama_panggilan.slice(0, 2)}
                </div>
                <h4 className="font-black text-slate-800 text-sm mt-2">{selectedDetailStudent.nama_lengkap}</h4>
                <p className="text-[10px] text-slate-500 font-mono mt-0.5">Registered: {selectedDetailStudent.tanggal_masuk}</p>

                {/* Level Tag */}
                <div className="mt-3 flex justify-center items-center gap-1.5">
                  <span className="text-[10px] text-slate-400 font-bold uppercase">Jilid Saat Ini:</span>
                  <span className="px-2 py-0.5 bg-emerald-600 text-white font-bold text-[10px] rounded">
                    {database.levels.find(l => l.id === selectedDetailStudent.current_level_id)?.nama}
                  </span>
                </div>
              </div>

              {/* Naik / Turun Jilid Actions */}
              <div className="bg-emerald-50/50 p-3 rounded-xl border border-emerald-100 space-y-2.5">
                <p className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider flex items-center gap-1">
                  <span>📈</span> Alur Penilaian Jilid (Kenaikan)
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleChangeLevelTier(selectedDetailStudent.id, 'down')}
                    className="py-2 bg-white hover:bg-amber-100 hover:text-amber-800 hover:border-amber-300 text-slate-600 border border-slate-200 rounded-lg text-[10px] font-bold flex items-center justify-center gap-1 cursor-pointer transition-all"
                  >
                    <ArrowDown size={12} /> Turun Jilid
                  </button>
                  <button
                    onClick={() => handleChangeLevelTier(selectedDetailStudent.id, 'up')}
                    className="py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[10px] font-bold flex items-center justify-center gap-1 cursor-pointer transition-all shadow shadow-emerald-600/10"
                  >
                    <ArrowUp size={12} /> Naik Jilid
                  </button>
                </div>
              </div>

              {/* Biodata Lengkap */}
              <div className="space-y-3.5 text-xs">
                <div className="border-b border-slate-50 pb-2">
                  <span className="text-[10px] text-slate-400 font-bold block">Tempat, Tgl Lahir:</span>
                  <span className="font-semibold text-slate-800">{selectedDetailStudent.tempat_lahir || "-"}, {selectedDetailStudent.tanggal_lahir ? new Date(selectedDetailStudent.tanggal_lahir).toLocaleDateString('id-ID', {day: 'numeric', month: 'long', year: 'numeric'}) : "-"}</span>
                </div>
                <div className="border-b border-slate-50 pb-2">
                  <span className="text-[10px] text-slate-400 font-bold block">Wali Orang Tua (Kontak):</span>
                  <span className="font-semibold text-slate-800">{selectedDetailStudent.nama_orang_tua || "-"} ({selectedDetailStudent.no_hp_orang_tua || "-"})</span>
                </div>
                <div className="border-b border-slate-50 pb-2">
                  <span className="text-[10px] text-slate-400 font-bold block">Alamat Rumah:</span>
                  <span className="font-semibold text-slate-800 leading-relaxed block text-slate-700">{selectedDetailStudent.alamat || "-"}</span>
                </div>

                {/* Level Histories logs */}
                <div className="space-y-2 pt-1">
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1">
                    <ClipboardList size={12} /> Log Mutasi Jilid TPQ
                  </p>
                  <div className="space-y-2 select-none max-h-36 overflow-y-auto">
                    {database.level_histories
                      .filter(h => h.user_id === selectedDetailStudent.id)
                      .reverse()
                      .map(hist => {
                        const lvl = database.levels.find(l => l.id === hist.level_id);
                        return (
                          <div key={hist.id} className="p-2 bg-slate-50 rounded-lg text-[10px]">
                            <div className="flex justify-between font-bold">
                              <span className={hist.tipe === 'naik' ? 'text-emerald-700' : hist.tipe === 'turun' ? 'text-amber-700' : 'text-slate-600'}>
                                {hist.tipe === 'naik' ? '▲ Naik Jilid' : hist.tipe === 'turun' ? '▼ Turun Jilid' : 'Penempatan Awal'}
                              </span>
                              <span className="text-slate-400 font-normal">{new Date(hist.created_at).toLocaleDateString()}</span>
                            </div>
                            <p className="text-slate-700 mt-1 font-semibold">Ke: {lvl?.nama}</p>
                            {hist.catatan && <p className="text-slate-500 italic mt-0.5">"{hist.catatan}"</p>}
                          </div>
                        );
                      })}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-dashed border-slate-300 shadow-sm p-8 text-center text-slate-400 flex flex-col items-center justify-center h-80 sticky top-4">
              <span className="text-4xl">👦</span>
              <h4 className="font-extrabold text-xs text-slate-600 uppercase tracking-widest mt-3">Detail Informasi Santri</h4>
              <p className="text-[11px] text-slate-400 mt-1 max-w-xs leading-relaxed">Klik baris nama salah satu murid di samping kiri untuk membuka kartu profil, detail riwayat wali, serta mutasi jilid.</p>
            </div>
          )}
        </div>
      </div>

      {/* Student Add / Edit Modals */}
      {showFormModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-lg w-full border border-slate-100 p-6 shadow-2xl">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-widest mb-4 border-b border-slate-50 pb-2 flex items-center gap-2">
              <span>👦</span> {formMode === 'add' ? "Pendaftaran Murid Baru" : "Edit Biodata Santri"}
            </h3>

            {errorMsg && (
              <div className="p-3 bg-red-50 border-l-4 border-red-500 text-red-700 text-xs font-semibold rounded mb-3 flex items-center gap-1.5">
                <AlertCircle size={15} /> {errorMsg}
              </div>
            )}

            <form onSubmit={handleSaveStudent} className="space-y-4 text-xs font-semibold">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Nama Lengkap Santri</label>
                  <input
                    type="text"
                    placeholder="Contoh: Muhammad Al-Fatih"
                    className="w-full px-4 py-2 bg-slate-50 text-slate-800 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
                    value={fullName}
                    onChange={e => setFullName(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Nama Panggilan (Username)</label>
                  <input
                    type="text"
                    placeholder="Contoh: Fatih"
                    className="w-full px-4 py-2 bg-slate-50 text-slate-800 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
                    value={nickName}
                    onChange={e => handleNickNameChange(e.target.value)}
                  />
                  <span className="text-[9px] text-slate-400 mt-0.5 block">Akun murid akan menggunakan format username huruf kecil dari panggilan ini.</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Jenis Kelamin</label>
                  <select
                    className="w-full px-4 py-2 bg-slate-50 text-slate-800 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
                    value={gender}
                    onChange={e => setGender(e.target.value as 'L' | 'P')}
                  >
                    <option value="L">Laki-laki (L)</option>
                    <option value="P">Perempuan (P)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Tempat Lahir</label>
                  <input
                    type="text"
                    placeholder="Depok"
                    className="w-full px-4 py-2 bg-slate-50 text-slate-800 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
                    value={birthPlace}
                    onChange={e => setBirthPlace(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Tanggal Lahir</label>
                  <input
                    type="date"
                    className="w-full px-4 py-2 bg-slate-50 text-slate-800 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:bg-white"
                    value={birthDate}
                    onChange={e => setBirthDate(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Nama Orang Tua / Wali</label>
                  <input
                    type="text"
                    placeholder="Contoh: Ayah Budi"
                    className="w-full px-4 py-2 bg-slate-50 text-slate-800 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
                    value={parentName}
                    onChange={e => setParentName(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">No. HP Orang Tua (Aktif WA)</label>
                  <input
                    type="text"
                    placeholder="Contoh: 081234..."
                    className="w-full px-4 py-2 bg-slate-50 text-slate-800 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
                    value={parentPhone}
                    onChange={e => setParentPhone(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Alamat Domisili Rumah</label>
                <textarea
                  rows={2}
                  placeholder="Isi alamat lengkap..."
                  className="w-full px-4 py-2 bg-slate-50 text-slate-800 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
                  value={address}
                  onChange={e => setAddress(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Level Jilid Saat Ini</label>
                  <select
                    className="w-full px-4 py-2 bg-slate-50 text-slate-800 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
                    value={activeLevelId}
                    onChange={e => setActiveLevelId(e.target.value)}
                  >
                    {database.levels.map(l => (
                      <option key={l.id} value={l.id}>{l.nama}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Status Keaktifan</label>
                  <select
                    className="w-full px-4 py-2 bg-slate-50 text-slate-800 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
                    value={studentActive ? "yes" : "no"}
                    onChange={e => setStudentActive(e.target.value === "yes")}
                  >
                    <option value="yes">Aktif Belajar</option>
                    <option value="no">Keluar / Nonaktif</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setShowFormModal(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg font-bold cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg font-bold cursor-pointer shadow-md"
                >
                  Simpan Data
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
