import React, { useState } from 'react';
import { ExternalLink, Pin, Plus, Trash2, X } from 'lucide-react';
import { ResourceCategory, ResourceItem } from '../types';
import { formatShortTurkishDate, sanitizeExternalUrl } from '../utils/helpers';

interface ResourcesSectionProps {
  resources: ResourceItem[];
  isAdmin: boolean;
  onAddResource: (item: Omit<ResourceItem, 'id' | 'createdAt'>) => void;
  onTogglePin: (id: string) => void;
  onDeleteResource: (id: string) => void;
}

const CATEGORIES: ResourceCategory[] = [
  'Duyuru',
  'Ders Notu',
  'Kaynak Bağlantısı',
  'Kitap Önerisi',
  'Çalışma Kağıdı',
];

export function ResourcesSection({
  resources,
  isAdmin,
  onAddResource,
  onTogglePin,
  onDeleteResource,
}: ResourcesSectionProps) {
  const [filterCat, setFilterCat] = useState<'tumu' | ResourceCategory>('tumu');
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ResourceCategory>('Duyuru');
  const [content, setContent] = useState('');
  const [url, setUrl] = useState('');
  const [pinned, setPinned] = useState(false);
  const [error, setError] = useState('');

  const filtered = [...resources]
    .filter((r) => filterCat === 'tumu' || r.category === filterCat)
    .sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!title.trim()) {
      setError('Lütfen başlık giriniz.');
      return;
    }
    if (!content.trim()) {
      setError('Lütfen mesaj veya açıklama metnini yazınız.');
      return;
    }

    let safeUrl: string | undefined = undefined;
    if (url.trim()) {
      const checked = sanitizeExternalUrl(url);
      if (!checked) {
        setError('Lütfen geçerli bir internet bağlantısı giriniz.');
        return;
      }
      safeUrl = checked;
    }

    onAddResource({
      title: title.trim(),
      category,
      content: content.trim(),
      url: safeUrl,
      pinned,
    });
    setTitle('');
    setContent('');
    setUrl('');
    setPinned(false);
    setShowForm(false);
  };

  return (
    <section className="space-y-5">
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#E2E8F0]">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#0F2547] tracking-tight">
              Kaynaklar, Notlar ve Duyurular
            </h2>
            <p className="text-sm text-[#475569] mt-1">
              Sınıf içi mesajlar, ders notları, kitap önerileri ve çalışma bağlantıları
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
              <span>{showForm ? 'Formu Kapat' : 'Kaynak / Not Ekle'}</span>
            </button>
          )}
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 py-4 border-b border-[#E2E8F0]">
          <button
            type="button"
            onClick={() => setFilterCat('tumu')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              filterCat === 'tumu'
                ? 'bg-[#0F2547] text-white'
                : 'bg-[#F1F5F9] text-[#334155] hover:bg-[#E2E8F0]'
            }`}
          >
            Tümü ({resources.length})
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilterCat(cat)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                filterCat === cat
                  ? 'bg-[#1D4ED8] text-white'
                  : 'bg-[#F1F5F9] text-[#334155] hover:bg-[#E2E8F0]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Add resource form */}
        {isAdmin && showForm && (
          <form
            onSubmit={handleSubmit}
            className="mt-4 p-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-md space-y-3"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-[#334155] mb-1">Başlık</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Örn: Sınav Hazırlık Notları"
                  className="w-full px-3 py-2 text-xs bg-white border border-[#CBD5E1] rounded-md"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#334155] mb-1">Kategori</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as ResourceCategory)}
                  className="w-full px-3 py-2 text-xs bg-white border border-[#CBD5E1] rounded-md"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#334155] mb-1">
                Mesaj / İçerik
              </label>
              <textarea
                rows={3}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Öğrencilerle paylaşmak istediğiniz notu veya duyuruyu yazınız..."
                className="w-full px-3 py-2 text-xs bg-white border border-[#CBD5E1] rounded-md"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
              <div>
                <label className="block text-xs font-medium text-[#334155] mb-1">
                  Bağlantı Adresi (İsteğe bağlı)
                </label>
                <input
                  type="text"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full px-3 py-2 text-xs bg-white border border-[#CBD5E1] rounded-md"
                />
              </div>
              <label className="inline-flex items-center gap-2 text-xs font-medium text-[#334155] sm:mt-5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={pinned}
                  onChange={(e) => setPinned(e.target.checked)}
                  className="rounded border-[#CBD5E1] accent-[#1D4ED8]"
                />
                <span>Bu mesajı en üstte sabitle</span>
              </label>
            </div>

            {error && <p className="text-xs text-[#B91C1C]">{error}</p>}

            <div className="flex items-center gap-2 pt-1">
              <button
                type="submit"
                className="px-4 py-2 text-xs font-semibold bg-[#1D4ED8] text-white rounded-md hover:bg-[#1E40AF] transition-colors cursor-pointer"
              >
                Kaynağı Yayınla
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

        {/* Resources list */}
        <div className="mt-4 divide-y divide-[#E2E8F0]">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-sm text-[#64748B]">
              Bu kategoride henüz kayıt bulunmuyor.
            </div>
          ) : (
            filtered.map((item) => (
              <article
                key={item.id}
                className="py-5 first:pt-2 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
              >
                <div className="space-y-1.5 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#64748B]">
                    <span className="font-semibold text-[#1D4ED8]">{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{formatShortTurkishDate(item.createdAt)}</span>
                    {item.pinned && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-[#0F2547]">Sabitlendi</span>
                      </>
                    )}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#0F2547]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#334155] leading-relaxed whitespace-pre-line max-w-2xl">
                    {item.content}
                  </p>
                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold text-[#1D4ED8] hover:underline"
                    >
                      <span>Kaynağı Aç</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                {isAdmin && (
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => onTogglePin(item.id)}
                      title={item.pinned ? 'Sabitlemeyi kaldır' : 'Üste sabitle'}
                      className={`p-2 rounded-md transition-colors cursor-pointer ${
                        item.pinned
                          ? 'text-[#1D4ED8] bg-[#EFF6FF]'
                          : 'text-[#94A3B8] hover:text-[#0F2547] hover:bg-[#F1F5F9]'
                      }`}
                    >
                      <Pin className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteResource(item.id)}
                      title="Kaydı sil"
                      className="p-2 text-[#94A3B8] hover:text-[#B91C1C] hover:bg-[#FEF2F2] rounded-md transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
