/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CurrentUser, Admin, User, TPQDatabase } from '../../types';
import { BookOpen, Shield, Users } from 'lucide-react';

interface LoginProps {
  database: TPQDatabase;
  onLoginSuccess: (user: CurrentUser) => void;
}

export default function Login({ database, onLoginSuccess }: LoginProps) {
  const admins = database.admins;
  const users = database.users;
  const tpqName = database.system_config.nama_tpq;
  const tpqLogo = database.system_config.logo_url;

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!username || !password) {
      setError('Harap isi username/email dan password.');
      return;
    }

    // Step 1: Check in Admin/Superadmin
    const foundAdmin = admins.find(a => a.email.toLowerCase() === username.trim().toLowerCase());
    if (foundAdmin) {
      if (!foundAdmin.is_active) {
        setError('Akun Anda tidak aktif. Hubungi pengurus.');
        return;
      }
      // password checked (for simulation, accepts password, or simply 'password')
      if (password === 'password' || password === '12345678') {
        onLoginSuccess({ role: foundAdmin.role, data: foundAdmin });
        return;
      }
    }

    // Step 2: Check in Murid
    const foundMurid = users.find(u => u.username.toLowerCase() === username.trim().toLowerCase());
    if (foundMurid) {
      if (!foundMurid.is_active) {
        setError('Akun Anda tidak aktif. Hubungi pengurus.');
        return;
      }
      // accepting any password for simulation, or same as username/default
      onLoginSuccess({ role: 'murid', data: foundMurid });
      return;
    }

    setError('Username atau password salah. Silakan coba lagi.');
  };

  const handleFastLogin = (role: 'superadmin' | 'admin' | 'murid', item?: any) => {
    if (role === 'superadmin') {
      const superadmin = admins.find(a => a.role === 'superadmin');
      if (superadmin) {
        onLoginSuccess({ role: 'superadmin', data: superadmin });
      }
    } else if (role === 'admin') {
      const admin = admins.find(a => a.role === 'admin');
      if (admin) {
        onLoginSuccess({ role: 'admin', data: admin });
      }
    } else if (role === 'murid' && item) {
      onLoginSuccess({ role: 'murid', data: item });
    }
  };

  return (
    <div className="h-full w-full bg-[#FDFBF7] flex flex-col justify-center items-center p-4 overflow-y-auto scrollbar-none">
      <div className="w-full bg-white rounded-3xl shadow-xl border border-[#E5E1DA] overflow-hidden">
        {/* Banner */}
        <div className="bg-[#3A4D39] text-[#ECE3CE] p-8 text-center relative overflow-hidden border-b border-[#E5E1DA]">
          <div className="absolute inset-0 bg-gradient-to-br from-[#4F6F52] to-[#3A4D39] opacity-90"></div>
          <div className="relative z-10 flex flex-col items-center">
            <span className="text-4xl mb-2 p-2 bg-white/10 rounded-2xl shadow-inner backdrop-blur-sm">{tpqLogo || "🕌"}</span>
            <h1 className="text-2xl font-bold font-sans tracking-tight text-[#FDFBF7]">{tpqName || "LMS TPQ"}</h1>
            <p className="text-[#ECE3CE]/80 text-xs mt-1 font-mono tracking-widest uppercase">Learning Management System</p>
          </div>
        </div>

        {/* Form Body */}
        <div className="p-6 bg-[#FDFBF7]">
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            {error && (
              <div className="p-3 bg-red-50 border-l-4 border-[#9A3B3B] rounded text-[#9A3B3B] text-xs font-medium">
                {error}
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-[#827C76] uppercase tracking-wider mb-1">
                Username / Email Penyelenggara
              </label>
              <input
                type="text"
                placeholder="fatih atau admin@tpq.com"
                className="w-full px-4 py-2 text-[#4F4A45] bg-[#FDFBF7] border border-[#E5E1DA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4F6F52] text-sm focus:bg-white transition-all"
                value={username}
                onChange={e => setUsername(e.target.value)}
              />
              <p className="text-[10px] text-[#827C76] mt-1">Hint: Gunakan 'admin@tpq.com' atau nama panggilan murid seperti 'fatih'</p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#827C76] uppercase tracking-wider mb-1">
                Kata Sandi (Password)
              </label>
              <input
                type="password"
                placeholder="Ketik password (apapun diizinkan di demo)"
                className="w-full px-4 py-2 text-[#4F4A45] bg-[#FDFBF7] border border-[#E5E1DA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4F6F52] text-sm focus:bg-white transition-all"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 bg-[#4F6F52] hover:bg-[#3A4D39] active:bg-[#3A4D39] text-[#FDFBF7] rounded-lg font-medium text-sm transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#4F6F52] shadow-md shadow-[#4F6F52]/10"
            >
              Masuk ke Aplikasi
            </button>
          </form>

          {/* Simulasi Login Box */}
          <div className="mt-8 pt-6 border-t border-[#E5E1DA]">
            <h2 className="text-xs font-bold text-[#827C76] uppercase tracking-wider mb-3 flex items-center gap-1.5 justify-center">
              <span>⚡</span> Simulasi Akses Akun Instan (Demo)
            </h2>
            <div className="space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleFastLogin('superadmin')}
                  className="flex items-center justify-center gap-1.5 p-2 bg-[#ECE3CE] hover:bg-[#A9B388] text-[#3A4D39] text-xs font-medium border border-[#E5E1DA] rounded-lg transition-all cursor-pointer"
                >
                  <Shield size={14} />
                  Superadmin
                </button>
                <button
                  type="button"
                  onClick={() => handleFastLogin('admin')}
                  className="flex items-center justify-center gap-1.5 p-2 bg-[#739072]/10 hover:bg-[#739072]/20 text-[#3A4D39] text-xs font-medium border border-[#739072]/20 transition-all cursor-pointer rounded-lg"
                >
                  <Users size={14} />
                  Admin Pengurus
                </button>
              </div>

              {/* Murid Quick Selector dropdown */}
              <div className="p-2.5 bg-[#ECE3CE]/30 rounded-lg border border-[#E5E1DA]">
                <p className="text-[10px] font-bold text-[#3A4D39] mb-1.5 flex items-center gap-1">
                  <BookOpen size={11} /> PILIHAN MASUK SEBAGAI MURID / ORANG TUA:
                </p>
                <div className="grid grid-cols-3 gap-1.5">
                  {users.slice(0, 6).map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => handleFastLogin('murid', m)}
                      className="p-1 text-[10px] font-medium bg-white hover:bg-[#4F6F52] hover:text-white text-[#3A4D39] transition-all border border-[#E5E1DA] rounded truncate cursor-pointer text-center"
                      title={m.nama_lengkap}
                    >
                      👦 {m.nama_panggilan}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
