/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { TPQDatabase, Pengumuman } from '../../types';
import { Plus, Trash2, Megaphone, Calendar, HelpCircle, Check } from 'lucide-react';

interface AnnouncementManagementProps {
  database: TPQDatabase;
  onUpdateDatabase: (newDb: TPQDatabase) => void;
  adminId: string;
}

export default function AnnouncementManagement({ database, onUpdateDatabase, adminId }: AnnouncementManagementProps) {
  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [targetAll, setTargetAll] = useState(true);
  const [targetLevelId, setTargetLevelId] = useState('level_1');
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState('');
  const [status, setStatus] = useState<'draft' | 'published'>('published');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSaveAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content) {
      alert("Harap isi Judul dan Isi Pengumuman!");
      return;
    }

    const newAnn: Pengumuman = {
      id: `ann_${Date.now()}`,
      admin_id: adminId,
      judul: title,
      isi: content,
      target_semua: targetAll,
      level_target_id: targetAll ? null : targetLevelId,
      tanggal_mulai: startDate,
      tanggal_berakhir: endDate || null,
      status,
      created_at: new Date().toISOString()
    };

    onUpdateDatabase({
      ...database,
      pengumumans: [...database.pengumumans, newAnn]
    });

    setShowModal(false);
    setSuccessMsg(`Berhasil menerbitkan pengumuman baru: '${title}'!`);
    setTimeout(() => setSuccessMsg(''), 3000);

    // Reset Form
    setTitle('');
    setContent('');
    setTargetAll(true);
  };

  const handleDeleteAnnouncement = (id: string) => {
    if (window.confirm("Beneran ingin menghapus pengumuman ini secara permanen?")) {
      const updated = database.pengumumans.filter(p => p.id !== id);
      onUpdateDatabase({
        ...database,
        pengumumans: updated
      });
      setSuccessMsg("Pengumuman berhasil ditarik.");
      setTimeout(() => setSuccessMsg(''), 3000);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <h1 className="text-xl font-bold font-sans tracking-tight text-slate-800">Manajemen Pengumuman TPQ</h1>
          <p className="text-xs text-slate-500 mt-1">Buat mading digital pengumuman libur, jadwal perlombaan, ujian lisan, maupun himbauan penting kepada orang tua.</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-md shadow-emerald-50 transition-all self-start"
        >
          <Plus size={16} /> Buat Pengumuman Baru
        </button>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-50 border-l-4 border-emerald-500 rounded-xl text-emerald-800 text-xs font-semibold flex items-center gap-1.5">
          <Check size={16} /> {successMsg}
        </div>
      )}

      {/* Grid of Announcements */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {database.pengumumans.length === 0 ? (
          <div className="md:col-span-2 bg-white rounded-2xl border border-dashed p-10 text-center text-slate-400">
            Tidak ada pengumuman terdaftar saat ini.
          </div>
        ) : (
          database.pengumumans.slice().reverse().map(p => {
            const targetLvl = p.target_semua ? "Semua Murid" : database.levels.find(l => l.id === p.level_target_id)?.nama || "Level Tertentu";
            return (
              <div key={p.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 space-y-3.5 relative flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <span className="px-2.5 py-0.5 bg-purple-50 border border-purple-100 rounded text-[9px] font-black uppercase text-purple-750 inline-flex items-center gap-1">
                      <Megaphone size={10} /> Target: {targetLvl}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase ${p.status === 'published' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-slate-50 text-slate-500'}`}>
                      {p.status}
                    </span>
                  </div>

                  <h3 className="font-extrabold text-slate-800 text-xs leading-snug">{p.judul}</h3>
                  <p className="text-[10.5px] text-slate-650 leading-relaxed font-semibold">{p.isi}</p>
                </div>

                <div className="pt-3 border-t border-slate-50 flex justify-between items-center text-[10px]">
                  <span className="text-slate-400 font-bold flex items-center gap-1 uppercase font-mono tracking-wider">
                    <Calendar size={11} className="shrink-0" /> Mulai: {p.tanggal_mulai}
                  </span>
                  
                  <button
                    onClick={() => handleDeleteAnnouncement(p.id)}
                    className="p-1 px-2.5 bg-red-50 hover:bg-red-150 text-red-650 rounded border border-red-100 text-[10px] font-black cursor-pointer text-red-650 transition-colors"
                  >
                    Tarik Pengumuman
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* CREATE MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full border border-slate-100 p-6 shadow-2xl relative">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4 border-b border-slate-50 pb-2">📢 Buat Pengumuman Digital</h3>
            
            <form onSubmit={handleSaveAnnouncement} className="space-y-4 text-xs font-semibold">
              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-550 mb-1">Judul Ringkas Pengumuman</label>
                <input
                  type="text"
                  placeholder="Contoh: Libur Memperingati Hari Raya..."
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg bg-slate-50 text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-550 mb-1">Isi Pesan Detail (Mading)</label>
                <textarea
                  rows={4}
                  placeholder="Ketik pengumuman lengkap di sini..."
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg bg-slate-50 text-slate-700 font-sans focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  value={content}
                  onChange={e => setContent(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-550 mb-1">Target Penerima</label>
                  <select
                    className="w-full px-4 py-2 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    value={targetAll ? "all" : "level"}
                    onChange={e => setTargetAll(e.target.value === "all")}
                  >
                    <option value="all">Semua Murid TPQ</option>
                    <option value="level">Tingkat Level Khusus</option>
                  </select>
                </div>

                {!targetAll && (
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-slate-550 mb-1">Pilih Level Khusus</label>
                    <select
                      className="w-full px-4 py-2 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      value={targetLevelId}
                      onChange={e => setTargetLevelId(e.target.value)}
                    >
                      {database.levels.map(l => (
                        <option key={l.id} value={l.id}>{l.nama}</option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-550 mb-1">Tanggal Tampil Mulai</label>
                  <input
                    type="date"
                    className="w-full px-4 py-2 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-bold"
                    value={startDate}
                    onChange={e => setStartDate(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-550 mb-1">Tanggal Selesai (Opsional)</label>
                  <input
                    type="date"
                    className="w-full px-4 py-2 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-bold"
                    value={endDate}
                    onChange={e => setEndDate(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-550 mb-1">Status Publikasi</label>
                <select
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  value={status}
                  onChange={e => setStatus(e.target.value as any)}
                >
                  <option value="published">Siarkan Langsung (Published)</option>
                  <option value="draft">Simpan Sebagai Draf (Draft)</option>
                </select>
              </div>

              <div className="pt-4 flex justify-end gap-2 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-slate-100 rounded-lg cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-emerald-700 text-white rounded-lg cursor-pointer"
                >
                  Publikasikan Mading
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
