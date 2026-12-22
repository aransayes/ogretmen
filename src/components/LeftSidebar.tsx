import React, { useState } from 'react';
import {
  BookOpen,
  CalendarCheck2,
  ClipboardList,
  ExternalLink,
  FolderOpen,
  Gamepad2,
  Hand,
  Home,
  Lock,
  LogOut,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { GameLink, SectionId } from '../types';
import { sanitizeExternalUrl } from '../utils/helpers';

interface LeftSidebarProps {
  activeSection: SectionId;
  onSelectSection: (section: SectionId) => void;
  games: GameLink[];
  isAdmin: boolean;
  onAddGame: (title: string, url: string, description: string) => void;
  onDeleteGame: (id: string) => void;
  onLogout: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const NAV_ITEMS: { id: SectionId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'overview', label: 'Ana Sayfa', icon: Home },
  { id: 'tracking', label: 'Haftalık Takip', icon: CalendarCheck2 },
  { id: 'homework', label: 'Ödevler', icon: ClipboardList },
  { id: 'plans', label: 'Ders Planlarım', icon: BookOpen },
  { id: 'games', label: 'Oyunlar', icon: Gamepad2 },
  { id: 'resources', label: 'Kaynaklar ve Notlar', icon: FolderOpen },
  { id: 'picker', label: 'Söz Hakkı', icon: Hand },
];

export function LeftSidebar({
  activeSection,
  onSelectSection,
  games,
  isAdmin,
  onAddGame,
  onDeleteGame,
  onLogout,
  mobileOpen,
  onCloseMobile,
}: LeftSidebarProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [gameTitle, setGameTitle] = useState('');
  const [gameUrl, setGameUrl] = useState('');
  const [gameDesc, setGameDesc] = useState('');
  const [formError, setFormError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    const title = gameTitle.trim();
    const safeUrl = sanitizeExternalUrl(gameUrl);
    if (!title) {
      setFormError('Lütfen oyun adını yazınız.');
      return;
    }
    if (!safeUrl) {
      setFormError('Geçerli bir bağlantı adresi giriniz.');
      return;
    }
    onAddGame(title, safeUrl, gameDesc.trim());
    setGameTitle('');
    setGameUrl('');
    setGameDesc('');
    setShowAddForm(false);
  };

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Navigation Menu */}
      <div className="px-4 pt-5 pb-4">
        <p className="px-3 mb-2 text-xs font-semibold text-[#64748B]">Portal Menüsü</p>
        <nav className="space-y-1" aria-label="Ana menü">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectSection(item.id);
                  onCloseMobile();
                }}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 text-sm rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#1D4ED8] text-white font-semibold'
                    : 'text-[#334155] hover:bg-[#F1F5F9] hover:text-[#0F2547] font-medium'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="mt-4 pt-4 border-t border-[#E2E8F0]">
          <button
            type="button"
            onClick={() => {
              onSelectSection('admin');
              onCloseMobile();
            }}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 text-sm rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              activeSection === 'admin'
                ? 'bg-[#0F2547] text-white font-semibold'
                : 'text-[#334155] hover:bg-[#F1F5F9] hover:text-[#0F2547] font-medium'
            }`}
          >
            <Lock className="w-4 h-4 shrink-0" />
            <span className="truncate">
              {isAdmin ? 'Yönetici Paneli' : 'Yönetici Girişi'}
            </span>
          </button>

          {isAdmin && (
            <button
              type="button"
              onClick={onLogout}
              className="mt-1 w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-[#B91C1C] hover:bg-[#FEF2F2] rounded-md transition-colors whitespace-nowrap cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5 shrink-0" />
              <span>Yönetici Çıkışı</span>
            </button>
          )}
        </div>
      </div>

      {/* Dedicated Game Zone on the Left */}
      <div className="mt-auto px-4 pt-4 pb-6 border-t border-[#E2E8F0] bg-[#F8FAFC]">
        <div className="flex items-center justify-between mb-3 px-1">
          <div className="flex items-center gap-2">
            <Gamepad2 className="w-4 h-4 text-[#1D4ED8]" />
            <h2 className="font-sans text-sm font-semibold text-[#0F2547]">Oyun Alanım</h2>
          </div>
          {isAdmin && (
            <button
              type="button"
              onClick={() => {
                setShowAddForm((v) => !v);
                setFormError('');
              }}
              className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-[#1D4ED8] hover:bg-[#EFF6FF] rounded-md transition-colors cursor-pointer"
            >
              {showAddForm ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
              <span>{showAddForm ? 'Kapat' : 'Ekle'}</span>
            </button>
          )}
        </div>

        {isAdmin && showAddForm && (
          <form onSubmit={handleSubmit} className="mb-3 p-3 bg-white border border-[#E2E8F0] rounded-md space-y-2.5">
            <div>
              <label className="block text-xs font-medium text-[#334155] mb-1">Oyun Adı</label>
              <input
                type="text"
                value={gameTitle}
                onChange={(e) => setGameTitle(e.target.value)}
                placeholder="Örn: Kelime Bulmaca"
                className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#CBD5E1] rounded-md focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/25 focus:border-[#1D4ED8]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#334155] mb-1">Oyun Bağlantısı</label>
              <input
                type="text"
                value={gameUrl}
                onChange={(e) => setGameUrl(e.target.value)}
                placeholder="https://..."
                className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#CBD5E1] rounded-md focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/25 focus:border-[#1D4ED8]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#334155] mb-1">Kısa Not (İsteğe bağlı)</label>
              <input
                type="text"
                value={gameDesc}
                onChange={(e) => setGameDesc(e.target.value)}
                placeholder="Örn: Türkçe kelime oyunu"
                className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#CBD5E1] rounded-md focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/25 focus:border-[#1D4ED8]"
              />
            </div>
            {formError && <p className="text-xs text-[#B91C1C]">{formError}</p>}
            <button
              type="submit"
              className="w-full py-1.5 text-xs font-medium bg-[#1D4ED8] text-white rounded-md hover:bg-[#1E40AF] transition-colors cursor-pointer"
            >
              Oyunu Kaydet
            </button>
          </form>
        )}

        {games.length === 0 ? (
          <div className="p-3 bg-white border border-dashed border-[#CBD5E1] rounded-md text-xs text-[#64748B] leading-relaxed">
            {isAdmin
              ? 'Henüz oyun eklenmedi. Yukarıdaki "Ekle" düğmesinden oyun adı ve linkini paylaşabilirsiniz.'
              : 'Öğretmeniniz henüz eğitsel oyun bağlantısı eklemedi.'}
          </div>
        ) : (
          <ul className="space-y-2 max-h-[260px] overflow-y-auto pr-0.5">
            {games.map((game) => (
              <li
                key={game.id}
                className="group bg-white border border-[#E2E8F0] rounded-md p-2.5 hover:border-[#1D4ED8]/40 transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <a
                    href={game.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-w-0 block"
                  >
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0F2547] group-hover:text-[#1D4ED8] transition-colors">
                      <span className="truncate">{game.title}</span>
                      <ExternalLink className="w-3 h-3 shrink-0 opacity-70" />
                    </div>
                    {game.description && (
                      <p className="text-[11px] text-[#64748B] mt-0.5 line-clamp-2">
                        {game.description}
                      </p>
                    )}
                  </a>
                  {isAdmin && (
                    <button
                      type="button"
                      onClick={() => onDeleteGame(game.id)}
                      title="Oyunu sil"
                      className="p-1 text-[#94A3B8] hover:text-[#B91C1C] transition-colors cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop persistent left rail */}
      <aside className="hidden lg:flex lg:flex-col w-[264px] shrink-0 bg-white border border-[#E2E8F0] rounded-xl overflow-hidden shadow-[0_1px_2px_rgba(15,23,42,0.04)] self-start sticky top-6">
        {sidebarContent}
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative w-[280px] max-w-[85vw] h-full bg-white shadow-xl flex flex-col overflow-y-auto">
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#E2E8F0]">
              <span className="font-display font-semibold text-[#0F2547]">Menü</span>
              <button
                type="button"
                onClick={onCloseMobile}
                className="p-1.5 text-[#475569] hover:text-[#0F2547] rounded-md cursor-pointer"
                aria-label="Menüyü kapat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1">{sidebarContent}</div>
          </aside>
        </div>
      )}
    </>
  );
}
