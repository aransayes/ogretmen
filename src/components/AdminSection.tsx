import React, { useState } from 'react';
import { Download, Lock, LogOut, RotateCcw, ShieldCheck, Upload } from 'lucide-react';
import { PortalState } from '../types';

interface AdminSectionProps {
  isAdmin: boolean;
  state: PortalState;
  onLogin: (username: string, password: string) => boolean;
  onLogout: () => void;
  onImportState: (next: PortalState) => void;
  onResetDefaults: () => void;
}

export function AdminSection({
  isAdmin,
  state,
  onLogin,
  onLogout,
  onImportState,
  onResetDefaults,
}: AdminSectionProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const ok = onLogin(username.trim(), password);
    if (!ok) {
      setError('Kullanıcı adı veya şifre hatalı.');
      return;
    }
    setUsername('');
    setPassword('');
    setNotice('Yönetici girişi başarılı. Artık tüm bölümlerde ekleme, düzenleme ve silme yapabilirsiniz.');
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ibrahim-zorlu-portal-yedek-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setNotice('Portal verileri JSON dosyası olarak indirildi.');
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as PortalState;
        if (Array.isArray(parsed.students) && Array.isArray(parsed.homeworks)) {
          onImportState(parsed);
          setNotice('Yedek dosyası başarıyla yüklendi.');
          setError('');
        } else {
          setError('Geçersiz yedek dosyası biçimi.');
        }
      } catch {
        setError('Dosya okunamadı. Lütfen geçerli bir JSON yedek dosyası seçiniz.');
      }
    };
    reader.readAsText(file, 'utf-8');
  };

  if (!isAdmin) {
    return (
      <section className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-8 max-w-lg mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-md bg-[#F1F5F9] flex items-center justify-center text-[#0F2547]">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#0F2547]">
              Yönetici Girişi
            </h2>
            <p className="text-xs text-[#64748B]">
              Ekleme, düzenleme ve silme yetkisi yalnızca öğretmene aittir.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 mt-5">
          <div>
            <label
              htmlFor="admin-username"
              className="block text-xs font-semibold text-[#334155] mb-1.5"
            >
              Kullanıcı Adı
            </label>
            <input
              id="admin-username"
              type="text"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Kullanıcı adınızı giriniz"
              className="w-full px-3.5 py-2.5 text-sm border border-[#CBD5E1] rounded-md focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/25 focus:border-[#1D4ED8]"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-semibold text-[#334155] mb-1.5"
            >
              Şifre
            </label>
            <input
              id="admin-password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Şifrenizi giriniz"
              className="w-full px-3.5 py-2.5 text-sm border border-[#CBD5E1] rounded-md focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/25 focus:border-[#1D4ED8]"
            />
          </div>

          {error && <p className="text-xs font-medium text-[#B91C1C]">{error}</p>}

          <button
            type="submit"
            className="w-full py-2.5 text-sm font-semibold bg-[#1D4ED8] text-white rounded-md hover:bg-[#1E40AF] transition-colors cursor-pointer"
          >
            Giriş Yap
          </button>
        </form>

        <p className="mt-5 pt-4 border-t border-[#E2E8F0] text-xs text-[#64748B] leading-relaxed">
          Öğrenciler giriş yapmadan tüm ödevleri, ders planlarını, kaynakları, oyun bağlantılarını ve duyuruları görüntüleyebilir.
        </p>
      </section>
    );
  }

  return (
    <section className="space-y-5">
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E2E8F0]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-md bg-[#F0FDF4] flex items-center justify-center text-[#15803D]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#0F2547]">
                Yönetici Paneli
              </h2>
              <p className="text-xs text-[#64748B]">
                Oturum açık · Tüm bölümlerde düzenleme yetkiniz aktif
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold border border-[#CBD5E1] text-[#B91C1C] hover:bg-[#FEF2F2] rounded-md transition-colors self-start cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Çıkış Yap</span>
          </button>
        </div>

        {notice && (
          <p className="mt-4 text-xs font-medium text-[#15803D] bg-[#F0FDF4] border border-[#BBF7D0] rounded-md px-3.5 py-2.5">
            {notice}
          </p>
        )}
        {error && (
          <p className="mt-4 text-xs font-medium text-[#B91C1C] bg-[#FEF2F2] border border-[#FECACA] rounded-md px-3.5 py-2.5">
            {error}
          </p>
        )}

        {/* Quick stats */}
        <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-4 pb-5 border-b border-[#E2E8F0]">
          <div>
            <p className="text-xs text-[#64748B]">Takip Öğrencisi</p>
            <p className="font-mono text-2xl font-semibold text-[#0F2547] tabular-nums mt-0.5">
              {state.students.length}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#64748B]">Söz Hakkı Listesi</p>
            <p className="font-mono text-2xl font-semibold text-[#0F2547] tabular-nums mt-0.5">
              {state.speakingStudents.length}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#64748B]">Ödev / Plan</p>
            <p className="font-mono text-2xl font-semibold text-[#0F2547] tabular-nums mt-0.5">
              {state.homeworks.length} / {state.lessonPlans.length}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#64748B]">Oyun / Kaynak</p>
            <p className="font-mono text-2xl font-semibold text-[#0F2547] tabular-nums mt-0.5">
              {state.games.length} / {state.resources.length}
            </p>
          </div>
        </div>

        {/* Backup & GitHub static note */}
        <div className="mt-5 space-y-4">
          <div>
            <h3 className="text-sm font-semibold text-[#0F2547]">Yedekleme ve Geri Yükleme</h3>
            <p className="text-xs text-[#475569] mt-1 leading-relaxed">
              Tüm veriler tarayıcınızda güvenle saklanır. Dilerseniz yedek dosyasını indirip başka bir cihazda yükleyebilirsiniz.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleExport}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#0F2547] text-white rounded-md hover:bg-[#1E3A5F] transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Yedek İndir (JSON)</span>
              </button>

              <label className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold border border-[#CBD5E1] text-[#0F2547] hover:bg-[#F1F5F9] rounded-md transition-colors cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                <span>Yedek Yükle</span>
                <input
                  type="file"
                  accept=".json,application/json"
                  onChange={handleImport}
                  className="sr-only"
                />
              </label>

              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#B91C1C] hover:bg-[#FEF2F2] rounded-md transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Varsayılan Verilere Dön</span>
                </button>
              ) : (
                <div className="inline-flex items-center gap-2">
                  <span className="text-xs text-[#B91C1C] font-medium">Emin misiniz?</span>
                  <button
                    type="button"
                    onClick={() => {
                      onResetDefaults();
                      setConfirmReset(false);
                      setNotice('Tüm veriler başlangıç durumuna sıfırlandı.');
                    }}
                    className="px-3 py-1.5 text-xs font-semibold bg-[#B91C1C] text-white rounded-md cursor-pointer"
                  >
                    Evet, Sıfırla
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="px-2.5 py-1.5 text-xs text-[#475569] cursor-pointer"
                  >
                    Vazgeç
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
