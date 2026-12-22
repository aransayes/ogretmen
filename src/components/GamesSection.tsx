import React, { useState } from 'react';
import { ExternalLink, Gamepad2, Maximize2, Plus, Trash2, X } from 'lucide-react';
import { GameLink } from '../types';
import { formatShortTurkishDate, sanitizeExternalUrl } from '../utils/helpers';

interface GamesSectionProps {
  games: GameLink[];
  isAdmin: boolean;
  onAddGame: (title: string, url: string, description: string) => void;
  onDeleteGame: (id: string) => void;
}

export function GamesSection({
  games,
  isAdmin,
  onAddGame,
  onDeleteGame,
}: GamesSectionProps) {
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [previewGame, setPreviewGame] = useState<GameLink | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const cleanTitle = title.trim();
    const safeUrl = sanitizeExternalUrl(url);
    if (!cleanTitle) {
      setError('Lütfen oyun adını yazınız.');
      return;
    }
    if (!safeUrl) {
      setError('Geçerli bir bağlantı adresi giriniz.');
      return;
    }
    onAddGame(cleanTitle, safeUrl, description.trim());
    setTitle('');
    setUrl('');
    setDescription('');
    setShowForm(false);
  };

  return (
    <section className="space-y-5">
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#E2E8F0]">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#0F2547] tracking-tight">
              Oyunlar
            </h2>
            <p className="text-sm text-[#475569] mt-1">
              Konuları eğlenerek pekiştirmek için seçilen etkileşimli sınıf oyunları
            </p>
          </div>
          {isAdmin && (
            <button
              type="button"
              onClick={() => {
                setShowForm((v) => !v);
                setError('');
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#1D4ED8] text-white rounded-md hover:bg-[#1E40AF] transition-colors self-start whitespace-nowrap cursor-pointer"
            >
              {showForm ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
              <span>{showForm ? 'Formu Kapat' : 'Yeni Oyun Ekle'}</span>
            </button>
          )}
        </div>

        {/* Admin Add Game Form */}
        {isAdmin && showForm && (
          <form
            onSubmit={handleSubmit}
            className="mt-4 p-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-md space-y-3"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-[#334155] mb-1">
                  Oyun Adı
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Örn: Ondalık Sayılar Oyunu"
                  className="w-full px-3 py-2 text-xs bg-white border border-[#CBD5E1] rounded-md focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/25 focus:border-[#1D4ED8]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#334155] mb-1">
                  Oyun Bağlantısı
                </label>
                <input
                  type="text"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full px-3 py-2 text-xs bg-white border border-[#CBD5E1] rounded-md focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/25 focus:border-[#1D4ED8]"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#334155] mb-1">
                Kısa Açıklama (İsteğe bağlı)
              </label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Örn: Konuyu pekiştiren etkinlik oyunu"
                className="w-full px-3 py-2 text-xs bg-white border border-[#CBD5E1] rounded-md focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/25 focus:border-[#1D4ED8]"
              />
            </div>
            {error && <p className="text-xs text-[#B91C1C]">{error}</p>}
            <div className="flex items-center gap-2 pt-1">
              <button
                type="submit"
                className="px-4 py-2 text-xs font-semibold bg-[#1D4ED8] text-white rounded-md hover:bg-[#1E40AF] transition-colors cursor-pointer"
              >
                Oyunu Kaydet
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-3 py-2 text-xs font-medium text-[#475569] hover:text-[#0F2547] cursor-pointer"
              >
                Vazgeç
              </button>
            </div>
          </form>
        )}

        {/* Games Grid */}
        {games.length === 0 ? (
          <div className="py-12 text-center text-sm text-[#64748B]">
            Henüz oyun eklenmemiş.
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
            {games.map((game) => {
              let hostname = '';
              try {
                hostname = new URL(game.url).hostname.replace(/^www\./, '');
              } catch {
                hostname = '';
              }
              return (
                <article
                  key={game.id}
                  className="border border-[#E2E8F0] rounded-lg p-5 bg-[#F8FAFC] flex flex-col justify-between gap-4 hover:border-[#1D4ED8]/45 transition-colors"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2 text-xs text-[#64748B]">
                        <Gamepad2 className="w-4 h-4 text-[#1D4ED8] shrink-0" />
                        <span>{hostname || 'Eğitsel Oyun'}</span>
                        {game.createdAt && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{formatShortTurkishDate(game.createdAt)}</span>
                          </>
                        )}
                      </div>
                      {isAdmin && (
                        <button
                          type="button"
                          onClick={() => {
                            if (previewGame?.id === game.id) setPreviewGame(null);
                            onDeleteGame(game.id);
                          }}
                          title="Oyunu sil"
                          className="p-1 text-[#94A3B8] hover:text-[#B91C1C] transition-colors cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    <h3 className="font-display text-xl font-semibold text-[#0F2547] mt-2.5">
                      {game.title}
                    </h3>
                    {game.description && (
                      <p className="text-sm text-[#334155] leading-relaxed mt-1.5">
                        {game.description}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <a
                      href={game.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#1D4ED8] text-white rounded-md hover:bg-[#1E40AF] transition-colors whitespace-nowrap"
                    >
                      <span>Oyunu Aç</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        setPreviewGame((prev) => (prev?.id === game.id ? null : game))
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold border border-[#CBD5E1] bg-white text-[#0F2547] hover:border-[#0F2547] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>{previewGame?.id === game.id ? 'Önizlemeyi Kapat' : 'Burada Önizle'}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Inline Embedded Preview */}
        {previewGame && (
          <div className="mt-6 border border-[#E2E8F0] rounded-lg overflow-hidden bg-white">
            <div className="px-4 py-3 bg-[#F8FAFC] border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#0F2547] truncate">
                  {previewGame.title}
                </p>
                <p className="text-xs text-[#64748B]">
                  Oyun burada açılmazsa sağdaki “Yeni Sekmede Aç” bağlantısını kullanın.
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={previewGame.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#1D4ED8] text-white rounded-md hover:bg-[#1E40AF] transition-colors whitespace-nowrap"
                >
                  <span>Yeni Sekmede Aç</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewGame(null)}
                  className="p-1.5 text-[#475569] hover:text-[#0F2547] rounded-md cursor-pointer"
                  aria-label="Önizlemeyi kapat"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <iframe
              src={previewGame.url}
              title={previewGame.title}
              className="w-full h-[540px] border-0 bg-white"
              allow="fullscreen"
              loading="lazy"
            />
          </div>
        )}
      </div>
    </section>
  );
}
