/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { TPQDatabase, Doa, Hadist, CeritaKisah, PanduanPraktik, LangkahPanduan } from '../../types';
import { BookOpen, Star, PenTool, Flame, Plus, Trash2, Edit2, Check, ArrowUp, ArrowDown } from 'lucide-react';

interface ContentManagementProps {
  database: TPQDatabase;
  onUpdateDatabase: (newDb: TPQDatabase) => void;
  adminId: string;
}

export default function ContentManagement({ database, onUpdateDatabase, adminId }: ContentManagementProps) {
  // Tabs: 'doa' | 'hadist' | 'cerita' | 'panduan'
  const [activeTab, setActiveTab] = useState<'doa' | 'hadist' | 'cerita' | 'panduan'>('doa');
  const [successMsg, setSuccessMsg] = useState('');

  // Form Modals
  const [showDoaModal, setShowDoaModal] = useState(false);
  const [showHadistModal, setShowHadistModal] = useState(false);
  const [showCeritaModal, setShowCeritaModal] = useState(false);
  const [showPanduanModal, setShowPanduanModal] = useState(false);

  // Form modes
  const [formMode, setFormMode] = useState<'add' | 'edit'>('add');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // States for Doa Form
  const [doaTitle, setDoaTitle] = useState('');
  const [doaArab, setDoaArab] = useState('');
  const [doaLatin, setDoaLatin] = useState('');
  const [doaTranslation, setDoaTranslation] = useState('');
  const [doaCategory, setDoaCategory] = useState('Harian');

  // States for Hadist Form
  const [hadistArab, setHadistArab] = useState('');
  const [hadistTranslation, setHadistTranslation] = useState('');
  const [hadistKitab, setHadistKitab] = useState('HR. Bukhari');
  const [hadistPerawi, setHadistPerawi] = useState('');
  const [hadistCategory, setHadistCategory] = useState('Adab');

  // States for Cerita Form
  const [storyTitle, setStoryTitle] = useState('');
  const [storyThumb, setStoryThumb] = useState('');
  const [storyCategory, setStoryCategory] = useState<'kisah_nabi' | 'kisah_sahabat' | 'islami_lainnya'>('kisah_nabi');
  const [storyContent, setStoryContent] = useState('');
  const [storyLvlId, setStoryLvlId] = useState<string | null>(null);

  // States for Panduan Form
  const [guideTitle, setGuideTitle] = useState('');
  const [guideCover, setGuideCover] = useState('');
  const [guideDesc, setGuideDesc] = useState('');
  const [guideType, setGuideType] = useState('Wudhu');
  const [guideLvlId, setGuideLvlId] = useState<string | null>(null);
  const [guideSteps, setGuideSteps] = useState<LangkahPanduan[]>([]);

  // Sub-states for Step input
  const [stepTitle, setStepTitle] = useState('');
  const [stepDesc, setStepDesc] = useState('');

  // Doa Management Logic 
  const handleOpenDoa = (mode: 'add' | 'edit', doa?: Doa) => {
    setFormMode(mode);
    if (mode === 'add') {
      setSelectedId(null);
      setDoaTitle('');
      setDoaArab('');
      setDoaLatin('');
      setDoaTranslation('');
      setDoaCategory('Harian');
    } else if (doa) {
      setSelectedId(doa.id);
      setDoaTitle(doa.judul);
      setDoaArab(doa.teks_arab);
      setDoaLatin(doa.transliterasi);
      setDoaTranslation(doa.terjemahan);
      setDoaCategory(doa.kategori);
    }
    setShowDoaModal(true);
  };

  const handleSaveDoa = (e: React.FormEvent) => {
    e.preventDefault();
    if (!doaTitle || !doaArab || !doaTranslation) {
      alert("Harap isi Judul, Teks Arab, dan Terjemahan!");
      return;
    }

    let updatedDuas = [...database.duas];
    if (formMode === 'add') {
      const newD: Doa = {
        id: `doa_${Date.now()}`,
        judul: doaTitle,
        teks_arab: doaArab,
        transliterasi: doaLatin,
        terjemahan: doaTranslation,
        kategori: doaCategory,
        is_active: true,
        urutan: database.duas.length + 1
      };
      updatedDuas.push(newD);
      setSuccessMsg("Berhasil menambahkan doa baru!");
    } else {
      updatedDuas = updatedDuas.map(d => d.id === selectedId ? {
        ...d,
        judul: doaTitle,
        teks_arab: doaArab,
        transliterasi: doaLatin,
        terjemahan: doaTranslation,
        kategori: doaCategory
      } : d);
      setSuccessMsg("Berhasil mengedit doa!");
    }

    onUpdateDatabase({ ...database, duas: updatedDuas });
    setShowDoaModal(false);
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handleDeleteDoa = (id: string) => {
    if (window.confirm("Beneran ingin menghapus doa ini dari daftar?")) {
      const updatedDuas = database.duas.filter(d => d.id !== id);
      onUpdateDatabase({ ...database, duas: updatedDuas });
      setSuccessMsg("Doa berhasil dihapus!");
      setTimeout(() => setSuccessMsg(''), 3000);
    }
  };

  // Hadist Management Logic
  const handleOpenHadist = (mode: 'add' | 'edit', hadist?: Hadist) => {
    setFormMode(mode);
    if (mode === 'add') {
      setSelectedId(null);
      setHadistArab('');
      setHadistTranslation('');
      setHadistKitab('HR. Bukhari');
      setHadistPerawi('');
      setHadistCategory('Adab');
    } else if (hadist) {
      setSelectedId(hadist.id);
      setHadistArab(hadist.teks_arab);
      setHadistTranslation(hadist.terjemahan);
      setHadistKitab(hadist.sumber_kitab);
      setHadistPerawi(hadist.perawi || '');
      setHadistCategory(hadist.kategori || 'Adab');
    }
    setShowHadistModal(true);
  };

  const handleSaveHadist = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hadistArab || !hadistTranslation || !hadistKitab) {
      alert("Harap isi teks Arab, Terjemahan, dan Kitab perawi!");
      return;
    }

    let updatedHadiths = [...database.hadiths];
    if (formMode === 'add') {
      const newH: Hadist = {
        id: `hadist_${Date.now()}`,
        teks_arab: hadistArab,
        terjemahan: hadistTranslation,
        sumber_kitab: hadistKitab,
        perawi: hadistPerawi,
        kategori: hadistCategory,
        is_active: true
      };
      updatedHadiths.push(newH);
      setSuccessMsg("Hadist baru berhasil diposting!");
    } else {
      updatedHadiths = updatedHadiths.map(h => h.id === selectedId ? {
        ...h,
        teks_arab: hadistArab,
        terjemahan: hadistTranslation,
        sumber_kitab: hadistKitab,
        perawi: hadistPerawi,
        kategori: hadistCategory
      } : h);
      setSuccessMsg("Hadist sukses di-update!");
    }

    onUpdateDatabase({ ...database, hadiths: updatedHadiths });
    setShowHadistModal(false);
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handleDeleteHadist = (id: string) => {
    if (window.confirm("Beneran ingin menghapus hadist ini?")) {
      const updated = database.hadiths.filter(h => h.id !== id);
      onUpdateDatabase({ ...database, hadiths: updated });
      setSuccessMsg("Hadist berhasil dipotong.");
      setTimeout(() => setSuccessMsg(''), 3000);
    }
  };

  // Cerita Kisah Logic
  const handleOpenCerita = (mode: 'add' | 'edit', story?: CeritaKisah) => {
    setFormMode(mode);
    if (mode === 'add') {
      setSelectedId(null);
      setStoryTitle('');
      setStoryThumb('https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500');
      setStoryCategory('kisah_nabi');
      setStoryContent('<p>Ketik jalan cerita islami yang indah di sini...</p>');
      setStoryLvlId(null);
    } else if (story) {
      setSelectedId(story.id);
      setStoryTitle(story.judul);
      setStoryThumb(story.thumbnail || '');
      setStoryCategory(story.kategori);
      setStoryContent(story.konten);
      setStoryLvlId(story.level_target_id);
    }
    setShowCeritaModal(true);
  };

  const handleSaveCerita = (e: React.FormEvent) => {
    e.preventDefault();
    if (!storyTitle || !storyContent) {
      alert("Harap isi Judul dan Konten Cerita!");
      return;
    }

    let updatedCerita = [...database.cerita_kisahs];
    if (formMode === 'add') {
      const newC: CeritaKisah = {
        id: `story_${Date.now()}`,
        admin_id: adminId,
        judul: storyTitle,
        thumbnail: storyThumb,
        konten: storyContent,
        kategori: storyCategory,
        level_target_id: storyLvlId,
        status: 'published',
        created_at: new Date().toISOString()
      };
      updatedCerita.push(newC);
      setSuccessMsg("Cerita luhur baru berhasil terpublikasi!");
    } else {
      updatedCerita = updatedCerita.map(c => c.id === selectedId ? {
        ...c,
        judul: storyTitle,
        thumbnail: storyThumb,
        konten: storyContent,
        kategori: storyCategory,
        level_target_id: storyLvlId
      } : c);
      setSuccessMsg("Cerita luhur diperbarui!");
    }

    onUpdateDatabase({ ...database, cerita_kisahs: updatedCerita });
    setShowCeritaModal(false);
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handleDeleteCerita = (id: string) => {
    if (window.confirm("Ingin menghapus artikel cerita ini secara permanen?")) {
      const updated = database.cerita_kisahs.filter(c => c.id !== id);
      onUpdateDatabase({ ...database, cerita_kisahs: updated });
      setSuccessMsg("Cerita dihapus.");
      setTimeout(() => setSuccessMsg(''), 3000);
    }
  };

  // Panduan Praktik Logic
  const handleOpenPanduan = (mode: 'add' | 'edit', guide?: PanduanPraktik) => {
    setFormMode(mode);
    if (mode === 'add') {
      setSelectedId(null);
      setGuideTitle('');
      setGuideCover('https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?w=500');
      setGuideDesc('');
      setGuideType('Wudhu');
      setGuideLvlId(null);
      setGuideSteps([]);
    } else if (guide) {
      setSelectedId(guide.id);
      setGuideTitle(guide.judul);
      setGuideCover(guide.cover_image || '');
      setGuideDesc(guide.deskripsi);
      setGuideType(guide.jenis_praktik);
      setGuideLvlId(guide.level_target_id);
      setGuideSteps(guide.langkah || []);
    }
    setShowPanduanModal(true);
    setStepTitle('');
    setStepDesc('');
  };

  // Add individual step inside guide steps array
  const handleAddStepToGuide = () => {
    if (!stepTitle || !stepDesc) {
      alert("Harap isi Judul Langkah dan Deskripsi langkah!");
      return;
    }
    const newSteps = [...guideSteps, {
      nomor_urut: guideSteps.length + 1,
      judul_langkah: stepTitle,
      deskripsi: stepDesc
    }];
    setGuideSteps(newSteps);
    setStepTitle('');
    setStepDesc('');
  };

  // Remove individual step inside guide steps array
  const handleRemoveStepFromGuide = (index: number) => {
    const filtered = guideSteps.filter((_, idx) => idx !== index)
      .map((st, i) => ({ ...st, nomor_urut: i + 1 })); // reorder sequence
    setGuideSteps(filtered);
  };

  // Reorder steps up or down
  const handleMoveStep = (index: number, direction: 'up' | 'down') => {
    if (direction === 'up' && index === 0) return;
    if (direction === 'down' && index === guideSteps.length - 1) return;

    const copy = [...guideSteps];
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    
    // Swap
    const temp = copy[index];
    copy[index] = copy[targetIdx];
    copy[targetIdx] = temp;

    // fix numbers
    const fixed = copy.map((st, i) => ({ ...st, nomor_urut: i + 1 }));
    setGuideSteps(fixed);
  };

  const handleSavePanduan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guideTitle || !guideDesc || guideSteps.length === 0) {
      alert("Panduan wajib memiliki Judul, Deskripsi, dan minimal satu Langkah step!");
      return;
    }

    let updatedGuides = [...database.panduan_praktiks];
    if (formMode === 'add') {
      const newP: PanduanPraktik = {
        id: `guide_${Date.now()}`,
        admin_id: adminId,
        judul: guideTitle,
        cover_image: guideCover,
        deskripsi: guideDesc,
        jenis_praktik: guideType,
        level_target_id: guideLvlId,
        status: 'published',
        langkah: guideSteps,
        created_at: new Date().toISOString()
      };
      updatedGuides.push(newP);
      setSuccessMsg("Panduan ibadah tuntas terbit!");
    } else {
      updatedGuides = updatedGuides.map(g => g.id === selectedId ? {
        ...g,
        judul: guideTitle,
        cover_image: guideCover,
        deskripsi: guideDesc,
        jenis_praktik: guideType,
        level_target_id: guideLvlId,
        langkah: guideSteps
      } : g);
      setSuccessMsg("Panduan ibadah diperbarui!");
    }

    onUpdateDatabase({ ...database, panduan_praktiks: updatedGuides });
    setShowPanduanModal(false);
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handleDeletePanduan = (id: string) => {
    if (window.confirm("Beneran ingin mendelete manual panduan praktik ibadah ini?")) {
      const updated = database.panduan_praktiks.filter(g => g.id !== id);
      onUpdateDatabase({ ...database, panduan_praktiks: updated });
      setSuccessMsg("Panduan dihapus.");
      setTimeout(() => setSuccessMsg(''), 3000);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <h1 className="text-xl font-bold font-sans tracking-tight text-slate-800">Manajemen Kurikulum & Konten Belajar</h1>
          <p className="text-xs text-slate-500 mt-1">Ubah atau pasok do'a harian, hadits adab, kisah teladan, dan langkah-langkah tata cara bersuci interaktif.</p>
        </div>
        
        {/* Quick Add Buttons depending on selected tab */}
        {activeTab === 'doa' && (
          <button onClick={() => handleOpenDoa('add')} className="px-3.5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold shrink-0 cursor-pointer">+ Tambah Doa Baru</button>
        )}
        {activeTab === 'hadist' && (
          <button onClick={() => handleOpenHadist('add')} className="px-3.5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold shrink-0 cursor-pointer">+ Posting Hadits Baru</button>
        )}
        {activeTab === 'cerita' && (
          <button onClick={() => handleOpenCerita('add')} className="px-3.5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold shrink-0 cursor-pointer">+ Tulis Cerita Baru</button>
        )}
        {activeTab === 'panduan' && (
          <button onClick={() => handleOpenPanduan('add')} className="px-3.5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold shrink-0 cursor-pointer">+ Susun Panduan Baru</button>
        )}
      </div>

      {/* Tabs */}
      <div className="flex border-b border-indigo-50">
        <button
          onClick={() => { setActiveTab('doa'); setSuccessMsg(''); }}
          className={`px-4 py-2.5 text-xs font-bold ${activeTab === 'doa' ? 'border-b-2 border-emerald-600 text-emerald-800' : 'text-slate-400 hover:text-slate-600'} cursor-pointer`}
        >
          🙏 Doa-Doa Harian ({database.duas.length})
        </button>
        <button
          onClick={() => { setActiveTab('hadist'); setSuccessMsg(''); }}
          className={`px-4 py-2.5 text-xs font-bold ${activeTab === 'hadist' ? 'border-b-2 border-emerald-600 text-emerald-800' : 'text-slate-400 hover:text-slate-600'} cursor-pointer`}
        >
          📜 Hadits Pilihan ({database.hadiths.length})
        </button>
        <button
          onClick={() => { setActiveTab('cerita'); setSuccessMsg(''); }}
          className={`px-4 py-2.5 text-xs font-bold ${activeTab === 'cerita' ? 'border-b-2 border-emerald-600 text-emerald-800' : 'text-slate-400 hover:text-slate-600'} cursor-pointer`}
        >
          📚 Cerita Kisah Islami ({database.cerita_kisahs.length})
        </button>
        <button
          onClick={() => { setActiveTab('panduan'); setSuccessMsg(''); }}
          className={`px-4 py-2.5 text-xs font-bold ${activeTab === 'panduan' ? 'border-b-2 border-emerald-600 text-emerald-800' : 'text-slate-400 hover:text-slate-600'} cursor-pointer`}
        >
          🏃 Panduan Praktik Rukun ({database.panduan_praktiks.length})
        </button>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-50 border-l-4 border-emerald-500 rounded-xl text-emerald-800 text-xs font-semibold">
          🎉 {successMsg}
        </div>
      )}

      {/* CONTENT LIST PANEL */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden p-5">
        
        {/* DOAS TAB */}
        {activeTab === 'doa' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {database.duas.map(doa => (
              <div key={doa.id} className="p-4 bg-slate-50 hover:bg-slate-100 rounded-2xl border border-slate-150 relative space-y-2 select-none group">
                <div className="flex justify-between items-start">
                  <span className="px-2 py-0.5 bg-emerald-50 border border-emerald-150 rounded text-[9px] font-black uppercase text-emerald-800">{doa.kategori}</span>
                  <div className="flex gap-1">
                    <button onClick={() => handleOpenDoa('edit', doa)} className="p-1 text-slate-500 hover:text-blue-650 cursor-pointer text-[10px] font-bold">Edit</button>
                    <button onClick={() => handleDeleteDoa(doa.id)} className="p-1 text-slate-450 hover:text-red-650 cursor-pointer text-[10px] font-bold text-red-600">Hapus</button>
                  </div>
                </div>
                <h4 className="font-extrabold text-slate-800 text-xs">{doa.judul}</h4>
                <p className="text-right text-base text-emerald-950 font-semibold font-serif py-1">{doa.teks_arab}</p>
                <p className="text-[10px] text-slate-500 italic mt-0.5 leading-normal">"{doa.transliterasi}"</p>
                <p className="text-[10px] text-slate-650 mt-1 leading-normal">Artinya: <span className="font-semibold text-slate-800">{doa.terjemahan}</span></p>
              </div>
            ))}
          </div>
        )}

        {/* HADITHS TAB */}
        {activeTab === 'hadist' && (
          <div className="space-y-4">
            {database.hadiths.map(h => (
              <div key={h.id} className="p-4 bg-slate-50 border border-slate-150 rounded-2xl relative space-y-2 select-none">
                <div className="flex justify-between items-start">
                  <span className="px-2 py-0.5 bg-emerald-50 border border-emerald-150 rounded text-[9px] font-black uppercase text-emerald-800 font-mono">Sanad: {h.sumber_kitab}</span>
                  <div className="flex gap-1.5 text-xs font-bold text-slate-500">
                    <button onClick={() => handleOpenHadist('edit', h)} className="hover:text-blue-600 cursor-pointer text-[10px]">Edit</button>
                    <button onClick={() => handleDeleteHadist(h.id)} className="hover:text-red-600 text-red-650 cursor-pointer text-[10px]">Hapus</button>
                  </div>
                </div>
                <p className="text-right text-base text-emerald-950 font-semibold font-serif py-1.5 leading-relaxed">{h.teks_arab}</p>
                <p className="text-xs text-slate-800 leading-relaxed font-semibold">Artinya: "{h.terjemahan}"</p>
                {h.perawi && <p className="text-[9px] text-slate-450 italic mt-0.5">Diriwayatkan oleh perawi hadits: {h.perawi}</p>}
              </div>
            ))}
          </div>
        )}

        {/* CERITA TAB */}
        {activeTab === 'cerita' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {database.cerita_kisahs.map(story => (
              <div key={story.id} className="bg-slate-50 hover:bg-slate-100 rounded-2xl border border-slate-150 overflow-hidden flex flex-col justify-between">
                {story.thumbnail && (
                  <img src={story.thumbnail} alt={story.judul} className="h-32 w-full object-cover shrink-0" referrerPolicy="no-referrer" />
                )}
                <div className="p-4 space-y-2 flex-grow flex flex-col justify-between">
                  <div className="space-y-1">
                    <div className="flex justify-between items-center text-[9px] uppercase font-bold text-emerald-800">
                      <span>👦 {story.kategori.replace('_', ' ')}</span>
                      <span className="text-[10px] font-mono">{new Date(story.created_at).toLocaleDateString()}</span>
                    </div>
                    <h3 className="font-extrabold text-slate-800 text-xs leading-snug">{story.judul}</h3>
                    {/* Render stripped snippet of content to maintain look */}
                    <div className="text-[10px] text-slate-500 leading-normal line-clamp-3" dangerouslySetInnerHTML={{ __html: story.konten }} />
                  </div>

                  <div className="pt-3 border-t border-slate-200 flex justify-end gap-2 text-xs">
                    <button onClick={() => handleOpenCerita('edit', story)} className="px-2.5 py-1 bg-white hover:bg-blue-50 text-slate-700 border border-slate-200 rounded font-bold cursor-pointer text-[10px]">Ubah Konten</button>
                    <button onClick={() => handleDeleteCerita(story.id)} className="px-2.5 py-1 bg-red-50 hover:bg-red-100 text-red-700 rounded font-bold cursor-pointer text-[10px] border border-red-100">Hapus</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* PRACTICAL GUIDES TAB */}
        {activeTab === 'panduan' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {database.panduan_praktiks.map(guide => (
              <div key={guide.id} className="bg-slate-50 hover:bg-slate-100 border border-slate-150 rounded-2xl overflow-hidden flex flex-col h-full justify-between">
                {guide.cover_image && (
                  <img src={guide.cover_image} alt={guide.judul} className="h-32 w-full object-cover shrink-0" referrerPolicy="no-referrer" />
                )}
                <div className="p-4 space-y-3 flex-grow flex flex-col justify-between">
                  <div className="space-y-1">
                    <div className="flex justify-between items-center text-[9px] uppercase font-bold text-emerald-850">
                      <span>🏃 Rukun {guide.jenis_praktik}</span>
                      <span>{guide.langkah.length} Langkah</span>
                    </div>
                    <h3 className="font-extrabold text-slate-850 text-xs text-slate-800 leading-snug">{guide.judul}</h3>
                    <p className="text-[10px] text-slate-500 leading-relaxed">{guide.deskripsi}</p>
                  </div>

                  <div className="pt-3 border-t border-slate-200 flex justify-end gap-2 text-xs">
                    <button onClick={() => handleOpenPanduan('edit', guide)} className="px-2.5 py-1 bg-white hover:bg-blue-50 text-slate-700 border border-slate-200 rounded font-bold cursor-pointer text-[10px]">Edit Materi</button>
                    <button onClick={() => handleDeletePanduan(guide.id)} className="px-2.5 py-1 bg-red-50/70 hover:bg-red-100 text-red-750 border border-red-100 rounded font-bold cursor-pointer text-[10px]">Hapus</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* DOA MODAL */}
      {showDoaModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full border border-slate-100 p-6 shadow-2xl">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-4 border-b border-slate-50 pb-2">📂 Form Kelola Do'a Belajar</h3>
            <form onSubmit={handleSaveDoa} className="space-y-4 text-xs font-semibold">
              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2">
                  <label className="block text-slate-400 uppercase tracking-widest text-[9px] mb-1">Judul Doa</label>
                  <input type="text" className="w-full px-4 py-2 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white" value={doaTitle} onChange={e => setDoaTitle(e.target.value)} placeholder="Contoh: Doa Masuk Masjid..." />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 uppercase tracking-widest text-[9px] mb-1">Teks Kaligrafi Arab</label>
                <textarea rows={2} className="w-full px-4 py-2 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white text-right font-serif text-base font-semibold" value={doaArab} onChange={e => setDoaArab(e.target.value)} />
              </div>

              <div>
                <label className="block text-slate-400 uppercase tracking-widest text-[9px] mb-1">Transliterasi Latin (Suku Kata)</label>
                <textarea rows={2} className="w-full px-4 py-2 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white italic" value={doaLatin} onChange={e => setDoaLatin(e.target.value)} placeholder="Allahumma..." />
              </div>

              <div>
                <label className="block text-slate-400 uppercase tracking-widest text-[9px] mb-1">Terjemahan Indonesia</label>
                <textarea rows={2} className="w-full px-4 py-2 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white" value={doaTranslation} onChange={e => setDoaTranslation(e.target.value)} />
              </div>

              <div>
                <label className="block text-slate-400 uppercase tracking-widest text-[9px] mb-1">Jenis Kategori Doa</label>
                <select className="w-full px-4 py-2 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white" value={doaCategory} onChange={e => setDoaCategory(e.target.value)}>
                  <option value="Harian">Harian (Aktivitas)</option>
                  <option value="Belajar">Pendidikan (Belajar / Orangtua)</option>
                  <option value="Keselamatan">Keselamatan Umum (Sapu Jagat)</option>
                </select>
              </div>

              <div className="pt-4 flex justify-end gap-2 text-xs">
                <button type="button" onClick={() => setShowDoaModal(false)} className="px-4 py-2 bg-slate-100 rounded-lg cursor-pointer">Batal</button>
                <button type="submit" className="px-5 py-2 bg-emerald-700 text-white rounded-lg font-bold cursor-pointer">Simpan Doa</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* HADIST MODAL */}
      {showHadistModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full border border-slate-100 p-6 shadow-2xl">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-4 border-b border-slate-50 pb-2">📁 Kelola Hadits Akhlaq</h3>
            <form onSubmit={handleSaveHadist} className="space-y-4 text-xs font-semibold">
              <div>
                <label className="block text-slate-400 uppercase tracking-widest text-[9px] mb-1">Teks Lafadz Arab</label>
                <textarea rows={2} className="w-full px-4 py-2 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white text-right font-serif text-base font-semibold" value={hadistArab} onChange={e => setAdjustedHadistArab(e.target.value)} />
              </div>

              <div>
                <label className="block text-slate-400 uppercase tracking-widest text-[9px] mb-1">Terjemahan Lengkap</label>
                <textarea rows={3} className="w-full px-4 py-2 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white" value={hadistTranslation} onChange={e => setHadistTranslation(e.target.value)} />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 uppercase tracking-widest text-[9px] mb-1">Kitab Sanad (Sumber)</label>
                  <input type="text" className="w-full px-4 py-2 border border-slate-200 rounded-lg bg-slate-50 text-slate-800 focus:bg-white" value={hadistKitab} onChange={e => setHadistKitab(e.target.value)} placeholder="HR. Bukhari & Muslim..." />
                </div>
                <div>
                  <label className="block text-slate-400 uppercase tracking-widest text-[9px] mb-1">Nama Perawi (Rawy)</label>
                  <input type="text" className="w-full px-4 py-2 border border-slate-200 rounded-lg bg-slate-50 text-slate-800 focus:bg-white" value={hadistPerawi} onChange={e => setHadistPerawi(e.target.value)} placeholder="Abu Hurairah..." />
                </div>
              </div>

              <div className="pt-4 flex justify-end gap-2 text-xs">
                <button type="button" onClick={() => setShowHadistModal(false)} className="px-4 py-2 bg-slate-100 rounded-lg cursor-pointer">Batal</button>
                <button type="submit" className="px-5 py-2 bg-emerald-700 text-white rounded-lg font-bold cursor-pointer">Simpan Hadist</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CERITA MODAL */}
      {showCeritaModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-lg w-full border border-slate-100 p-6 shadow-2xl">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-4 border-b border-slate-50 pb-2">📝 Tulis Cerita Kisah Islami</h3>
            <form onSubmit={handleSaveCerita} className="space-y-4 text-xs font-semibold">
              <div>
                <label className="block text-slate-400 uppercase tracking-widest text-[9px] mb-1">Judul Artikel Kisah</label>
                <input type="text" className="w-full px-4 py-2 border border-slate-200 rounded-lg bg-slate-50 text-slate-850 text-slate-800 focus:bg-white" value={storyTitle} onChange={e => setStoryTitle(e.target.value)} placeholder="Contoh: Kejujuran Gadis Pemerah Susu..." />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 uppercase tracking-widest text-[9px] mb-1">Image Thumbnail (Unsplash URL)</label>
                  <input type="text" className="w-full px-4 py-2 border border-slate-200 rounded-lg bg-slate-50 text-slate-800 focus:bg-white text-[10px]" value={storyThumb} onChange={e => setStoryThumb(e.target.value)} />
                </div>

                <div>
                  <label className="block text-slate-400 uppercase tracking-widest text-[9px] mb-1">Kategori Cerita</label>
                  <select className="w-full px-4 py-2 border border-slate-200 rounded-lg bg-slate-50 text-slate-850 text-slate-850 focus:bg-white text-slate-800" value={storyCategory} onChange={e => setStoryCategory(e.target.value as any)}>
                    <option value="kisah_nabi">Kisah Suri Tauladan Nabi</option>
                    <option value="kisah_sahabat">Kisah Perjuangan Sahabat Nabi</option>
                    <option value="islami_lainnya">Hikayat Islami Lainnya</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-400 uppercase tracking-widest text-[9px] mb-1">Isi Cerita Lengkap (Masukkan Tag HTML Sederhana)</label>
                <textarea rows={6} className="w-full px-4 py-2 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white text-slate-700 font-sans" value={storyContent} onChange={e => setStoryContent(e.target.value)} />
              </div>

              <div className="pt-4 flex justify-end gap-2 text-xs font-bold">
                <button type="button" onClick={() => setShowCeritaModal(false)} className="px-4 py-2 bg-slate-100 rounded-lg cursor-pointer text-slate-550">Batal</button>
                <button type="submit" className="px-5 py-2 bg-emerald-700 text-white rounded-lg cursor-pointer">Terbitkan Cerita</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PANDUAN MODAL */}
      {showPanduanModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-2xl w-full border border-slate-100 p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-4 border-b border-slate-50 pb-2">📋 Penyusunan Panduan Rukun Fiqih</h3>
            <form onSubmit={handleSavePanduan} className="space-y-4 text-xs font-semibold">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 uppercase tracking-widest text-[9px] mb-1">Judul Utama Panduan</label>
                  <input type="text" className="w-full px-4 py-2 border border-slate-200 rounded-lg bg-slate-50 text-slate-800 focus:bg-white" value={guideTitle} onChange={e => setGuideTitle(e.target.value)} placeholder="Contoh: Tata Cara Sholat Maghrib..." />
                </div>
                <div>
                  <label className="block text-slate-400 uppercase tracking-widest text-[9px] mb-1">Jenis Praktik</label>
                  <input type="text" className="w-full px-4 py-2 border border-slate-200 rounded-lg bg-slate-50 text-slate-800 focus:bg-white" value={guideType} onChange={e => setGuideType(e.target.value)} placeholder="Contoh: Wudhu, Sholat, Tayamum..." />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 uppercase tracking-widest text-[9px] mb-1">Deskripsi Singkat Pengantar</label>
                  <textarea rows={2} className="w-full px-4 py-2 border border-slate-200 rounded-lg bg-slate-50 text-slate-800 focus:bg-white text-[11px]" value={guideDesc} onChange={e => setGuideDesc(e.target.value)} />
                </div>
                <div>
                  <label className="block text-slate-400 uppercase tracking-widest text-[9px] mb-1">Cover Image (Unsplash URL)</label>
                  <input type="text" className="w-full px-4 py-2 border border-slate-200 rounded-lg bg-slate-50 text-slate-700 text-[10px]" value={guideCover} onChange={e => setGuideCover(e.target.value)} />
                </div>
              </div>

              {/* Steps Creator List */}
              <div className="p-3 bg-slate-50 rounded-xl space-y-3">
                <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">🛠️ Daftarkan Langkah Rukun ({guideSteps.length} Terpajang)</h4>
                
                {/* Steps Array */}
                <div className="space-y-1.5 max-h-40 overflow-y-auto">
                  {guideSteps.length === 0 ? (
                    <p className="text-[10px] text-slate-400 italic py-2 text-center bg-white rounded-lg border">Belum ada langkah yang dikoordinasikan.</p>
                  ) : (
                    guideSteps.map((st, idx) => (
                      <div key={st.nomor_urut} className="flex justify-between items-center bg-white p-2 border border-slate-150 rounded-lg text-[10px]">
                        <span className="font-bold text-slate-800">{st.nomor_urut}. {st.judul_langkah}</span>
                        <div className="flex gap-1">
                          <button type="button" onClick={() => handleMoveStep(idx, 'up')} className="p-1 text-slate-400 hover:text-slate-700">▲</button>
                          <button type="button" onClick={() => handleMoveStep(idx, 'down')} className="p-1 text-slate-400 hover:text-slate-700">▼</button>
                          <button type="button" onClick={() => handleRemoveStepFromGuide(idx)} className="p-1 px-1.5 text-red-650 hover:text-red-750 font-bold bg-red-50 rounded-sm text-red-600">X</button>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Sub-form to add steps */}
                <div className="bg-white p-3 rounded-lg border space-y-2 border-slate-150 relative">
                  <div className="grid grid-cols-3 gap-2">
                    <div className="col-span-1">
                      <input type="text" className="w-full p-1.5 text-[10px] border rounded" placeholder="Judul Langkah..." value={stepTitle} onChange={e => setStepTitle(e.target.value)} />
                    </div>
                    <div className="col-span-2">
                      <input type="text" className="w-full p-1.5 text-[10px] border rounded" placeholder="Ketik penugasan deskripsi gerakan..." value={stepDesc} onChange={e => setStepDesc(e.target.value)} />
                    </div>
                  </div>
                  <button type="button" onClick={handleAddStepToGuide} className="w-full py-1 bg-emerald-600 text-white rounded text-[9px] font-bold cursor-pointer">+ Tambahkan Sesi Langkah Ini</button>
                </div>
              </div>

              <div className="pt-4 flex justify-end gap-2 text-xs">
                <button type="button" onClick={() => setShowPanduanModal(false)} className="px-4 py-2 bg-slate-100 rounded-lg cursor-pointer">Batal</button>
                <button type="submit" className="px-5 py-2 bg-emerald-700 text-white rounded-lg font-bold cursor-pointer shadow">Simpan Panduan</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );

  // Hook to handle adjusted typing
  function setAdjustedHadistArab(val: string) {
    setHadistArab(val);
  }
}
