import React, { useState } from 'react';
import { CalendarPlus, Plus, Trash2, X } from 'lucide-react';
import { HomeworkItem } from '../types';
import { buildGoogleCalendarUrl, formatTurkishDate } from '../utils/helpers';

interface HomeworkSectionProps {
  homeworks: HomeworkItem[];
  weekLabels: string[];
  activeWeek: string;
  isAdmin: boolean;
  onAddHomework: (item: Omit<HomeworkItem, 'id' | 'createdAt'>) => void;
  onDeleteHomework: (id: string) => void;
}

function getDefaultDueDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 3);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`;
}

export function HomeworkSection({
  homeworks,
  weekLabels,
  activeWeek,
  isAdmin,
  onAddHomework,
  onDeleteHomework,
}: HomeworkSectionProps) {
  const [filterWeek, setFilterWeek] = useState<string>('tumu');
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('Türkçe');
  const [description, setDescription] = useState('');
  const [weekLabel, setWeekLabel] = useState(activeWeek);
  const [dueDate, setDueDate] = useState(getDefaultDueDate());
  const [dueTime, setDueTime] = useState('09:00');
  const [error, setError] = useState('');

  const filtered =
    filterWeek === 'tumu'
      ? homeworks
      : homeworks.filter((hw) => hw.weekLabel === filterWeek);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!title.trim()) {
      setError('Lütfen ödev başlığını giriniz.');
      return;
    }
    if (!dueDate) {
      setError('Lütfen teslim tarihini seçiniz.');
      return;
    }
    onAddHomework({
      title: title.trim(),
      subject: subject.trim() || 'Genel',
      description: description.trim() || 'Belirtilen tarihe kadar tamamlayınız.',
      weekLabel,
      dueDate,
      dueTime: dueTime || '09:00',
    });
    setTitle('');
    setDescription('');
    setShowForm(false);
  };

  return (
    <section className="space-y-5">
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#E2E8F0]">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#0F2547] tracking-tight">
              Haftalık Ödevler
            </h2>
            <p className="text-sm text-[#475569] mt-1">
              Teslim tarihini kaçırmamak için ödevleri Google Takvim’e ekleyip bildirim alabilirsiniz.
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
              <span>{showForm ? 'Formu Kapat' : 'Yeni Ödev Ekle'}</span>
            </button>
          )}
        </div>

        {/* Filter bar */}
        <div className="flex flex-wrap items-center gap-1.5 py-4 border-b border-[#E2E8F0]">
          <button
            type="button"
            onClick={() => setFilterWeek('tumu')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              filterWeek === 'tumu'
                ? 'bg-[#0F2547] text-white'
                : 'bg-[#F1F5F9] text-[#334155] hover:bg-[#E2E8F0]'
            }`}
          >
            Tümü ({homeworks.length})
          </button>
          {weekLabels.map((w) => (
            <button
              key={w}
              type="button"
              onClick={() => setFilterWeek(w)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                filterWeek === w
                  ? 'bg-[#1D4ED8] text-white'
                  : 'bg-[#F1F5F9] text-[#334155] hover:bg-[#E2E8F0]'
              }`}
            >
              {w}
            </button>
          ))}
        </div>

        {/* Admin add homework form */}
        {isAdmin && showForm && (
          <form
            onSubmit={handleSubmit}
            className="mt-4 p-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-md space-y-3"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-[#334155] mb-1">
                  Ödev Başlığı
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Örn: Şiir İnceleme Çalışması"
                  className="w-full px-3 py-2 text-xs bg-white border border-[#CBD5E1] rounded-md focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/25 focus:border-[#1D4ED8]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#334155] mb-1">Ders</label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Örn: Türkçe, Matematik"
                  className="w-full px-3 py-2 text-xs bg-white border border-[#CBD5E1] rounded-md focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/25 focus:border-[#1D4ED8]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#334155] mb-1">
                Açıklama ve Yönerge
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Öğrencilerin yapması gereken çalışmayı detaylı yazınız..."
                className="w-full px-3 py-2 text-xs bg-white border border-[#CBD5E1] rounded-md focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/25 focus:border-[#1D4ED8]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-medium text-[#334155] mb-1">Hafta</label>
                <select
                  value={weekLabel}
                  onChange={(e) => setWeekLabel(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white border border-[#CBD5E1] rounded-md focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/25 focus:border-[#1D4ED8]"
                >
                  {weekLabels.map((w) => (
                    <option key={w} value={w}>
                      {w}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#334155] mb-1">
                  Teslim Tarihi
                </label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white border border-[#CBD5E1] rounded-md focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/25 focus:border-[#1D4ED8]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#334155] mb-1">
                  Hatırlatma Saati
                </label>
                <input
                  type="time"
                  value={dueTime}
                  onChange={(e) => setDueTime(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white border border-[#CBD5E1] rounded-md focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/25 focus:border-[#1D4ED8]"
                />
              </div>
            </div>

            {error && <p className="text-xs text-[#B91C1C]">{error}</p>}

            <div className="flex items-center gap-2 pt-1">
              <button
                type="submit"
                className="px-4 py-2 text-xs font-semibold bg-[#1D4ED8] text-white rounded-md hover:bg-[#1E40AF] transition-colors cursor-pointer"
              >
                Ödevi Yayınla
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

        {/* Homework items list */}
        <div className="mt-4 divide-y divide-[#E2E8F0]">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-sm text-[#64748B]">
              Bu hafta için henüz ödev eklenmemiş.
            </div>
          ) : (
            filtered.map((hw) => {
              const calendarUrl = buildGoogleCalendarUrl(hw);
              return (
                <article
                  key={hw.id}
                  className="py-5 first:pt-2 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                >
                  <div className="space-y-1.5 min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#64748B]">
                      <span className="font-semibold text-[#1D4ED8]">{hw.subject}</span>
                      <span aria-hidden="true">·</span>
                      <span>{hw.weekLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        Teslim: {formatTurkishDate(hw.dueDate)} ({hw.dueTime})
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-[#0F2547]">
                      {hw.title}
                    </h3>
                    <p className="text-sm text-[#334155] leading-relaxed max-w-2xl">
                      {hw.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 sm:pt-1">
                    <a
                      href={calendarUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold border border-[#CBD5E1] text-[#0F2547] bg-white hover:border-[#1D4ED8] hover:text-[#1D4ED8] rounded-md transition-colors whitespace-nowrap"
                    >
                      <CalendarPlus className="w-3.5 h-3.5 shrink-0" />
                      <span>Google Takvime Ekle</span>
                    </a>
                    {isAdmin && (
                      <button
                        type="button"
                        onClick={() => onDeleteHomework(hw.id)}
                        title="Ödevi sil"
                        className="p-2 text-[#94A3B8] hover:text-[#B91C1C] hover:bg-[#FEF2F2] rounded-md transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
